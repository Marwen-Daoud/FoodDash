<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Commande;
use App\Models\Menu;
use App\Models\Restaurant;
use App\Models\Review;
use Illuminate\Http\Request;

class CommandeController extends Controller
{
    /**
     * Status transition map — defines what each role can transition to.
     * Key: current status => allowed next statuses by role.
     */
    private const TRANSITIONS = [
        'restaurant' => [
            'en_attente'    => ['acceptee', 'refusee'],
            'acceptee'      => ['en_preparation'],
            'en_preparation' => ['prete'],
        ],
        'livreur' => [
            'prete'       => ['en_livraison'],
            'en_livraison' => ['livree'],
        ],
    ];

    /**
     * Place a new order.
     * Client role only.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'restaurant_id' => 'required|exists:restaurants,id',
            'adresse'       => 'required|string|max:500',
            'items'         => 'required|array|min:1',
            'items.*.menu_id'  => 'required|exists:menus,id',
            'items.*.quantity' => 'required|integer|min:1',
            'payment_method'   => 'required|in:cash,card',
        ]);

        // Calculate total from DB prices (never trust client-sent prices)
        $total = 0;
        $itemsData = [];

        foreach ($validated['items'] as $item) {
            $menu = Menu::findOrFail($item['menu_id']);
            $subtotal = $menu->price * $item['quantity'];
            $total += $subtotal;

            $itemsData[] = [
                'menu_id'  => $menu->id,
                'name'     => $menu->name,
                'price'    => $menu->price,
                'quantity' => $item['quantity'],
            ];
        }

        $fraisLivraison = config('order.delivery_fee', 2.5);
        $total += $fraisLivraison;

        $commande = Commande::create([
            'user_id'        => $request->user()->id,
            'restaurant_id'  => $validated['restaurant_id'],
            'adresse'        => $validated['adresse'],
            'total'          => $total,
            'frais_livraison' => $fraisLivraison,
            'payment_method' => $validated['payment_method'],
            'statut'         => 'en_attente',
        ]);

        $commande->items()->createMany($itemsData);

        return response()->json(
            $commande->load(['items', 'restaurant', 'user']),
            201
        );
    }

    /**
     * Get order details.
     * Authenticated users only — client sees own orders,
     * restaurant sees their orders, livreur sees their deliveries.
     */
    public function show(Request $request, $id)
    {
        $user = $request->user();
        $commande = Commande::with(['items', 'restaurant', 'user', 'livreur'])->findOrFail($id);

        // Authorization check
        $canView = match($user->role) {
            'client'     => $commande->user_id === $user->id,
            'restaurant' => $user->restaurant?->id === $commande->restaurant_id,
            'livreur'    => $commande->livreur_id === $user->id
                         || in_array($commande->statut, ['prete', 'en_livraison', 'livree']),
            default      => false,
        };

        if (!$canView) {
            return response()->json(['message' => 'Accès non autorisé.'], 403);
        }

        return response()->json($commande);
    }

    /**
     * Get all orders for the authenticated restaurant.
     * Restaurant role only.
     */
    public function mesCommandes(Request $request)
    {
        $user = $request->user();
        $restaurant = $user->restaurant;

        if (!$restaurant) {
            return response()->json(['message' => 'Aucun restaurant associé à ce compte.'], 404);
        }

        $commandes = Commande::with(['items', 'user', 'livreur'])
            ->where('restaurant_id', $restaurant->id)
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($commandes);
    }

    /**
     * Get all orders for the authenticated client.
     * Client role only.
     */
    public function mesCommandesClient(Request $request)
    {
        $user = $request->user();

        $commandes = Commande::with(['items', 'restaurant', 'livreur'])
            ->where('user_id', $user->id)
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($commandes);
    }

    /**
     * Get all ready orders for delivery (livreur picks up).
     * Livreur role only.
     */
    public function commandesDisponibles(Request $request)
    {
        $livreurLat = $request->query('lat');
        $livreurLng = $request->query('lng');

        $commandes = Commande::with(['items', 'restaurant', 'user'])
            ->whereIn('statut', ['prete', 'en_livraison'])
            ->get();

        // Calculate distance for each commande and sort by proximity
        if ($livreurLat && $livreurLng) {
            $commandes = $commandes->map(function ($commande) use ($livreurLat, $livreurLng) {
                $restaurant = $commande->restaurant;
                if ($restaurant && $restaurant->latitude && $restaurant->longitude) {
                    $distance = $this->haversineDistance(
                        $livreurLat, $livreurLng,
                        $restaurant->latitude, $restaurant->longitude
                    );
                    $commande->distance_km = round($distance, 2);
                } else {
                    $commande->distance_km = null;
                }
                return $commande;
            })->sortBy(function ($commande) {
                return $commande->distance_km ?? 999999;
            })->values();
        }

        return response()->json($commandes);
    }

    private function haversineDistance($lat1, $lng1, $lat2, $lng2)
    {
        $earthRadius = 6371; // km

        $dLat = deg2rad($lat2 - $lat1);
        $dLng = deg2rad($lng2 - $lng1);

        $a = sin($dLat / 2) * sin($dLat / 2) +
             cos(deg2rad($lat1)) * cos(deg2rad($lat2)) *
             sin($dLng / 2) * sin($dLng / 2);

        $c = 2 * atan2(sqrt($a), sqrt(1 - $a));

        return $earthRadius * $c;
    }

    /**
     * Livreur broadcasts their GPS position for an active delivery.
     * PUT /api/commandes/{id}/gps
     */
    public function updateGps(Request $request, $id)
    {
        $validated = $request->validate([
            'lat' => 'required|numeric|between:-90,90',
            'lng' => 'required|numeric|between:-180,180',
        ]);

        $commande = Commande::findOrFail($id);

        // Only the assigned livreur can update GPS
        if ($commande->livreur_id !== $request->user()->id) {
            return response()->json(['message' => 'Non autorisé.'], 403);
        }

        $commande->update([
            'livreur_lat'            => $validated['lat'],
            'livreur_lng'            => $validated['lng'],
            'livreur_gps_updated_at' => now(),
        ]);

        return response()->json(['ok' => true]);
    }
    public function updateStatut(Request $request, $id)
    {
        $validated = $request->validate([
            'statut' => 'required|string'
        ]);
        $requestedStatut = $validated['statut'];

        $user = $request->user();
        $commande = Commande::with(['restaurant'])->findOrFail($id);

        // Get allowed transitions for this role
        $transitions = self::TRANSITIONS[$user->role] ?? null;

        if (!$transitions) {
            return response()->json(['message' => 'Votre rôle ne peut pas modifier le statut.'], 403);
        }

        $currentStatut = $commande->statut;
        $allowedNext = $transitions[$currentStatut] ?? [];

        if (!in_array($requestedStatut, $allowedNext)) {
            return response()->json([
                'message' => "Transition non autorisée de {$currentStatut} vers {$requestedStatut}.",
            ], 422);
        }

        // Restaurant: must own the restaurant
        if ($user->role === 'restaurant') {
            if ($user->restaurant?->id !== $commande->restaurant_id) {
                return response()->json(['message' => 'Vous ne gérez pas ce restaurant.'], 403);
            }
        }

        // Livreur: assign themselves to pick up
        if ($user->role === 'livreur' && $currentStatut === 'prete') {
            $commande->livreur_id = $user->id;
        }

        $commande->statut = $requestedStatut;
        $commande->save();

        return response()->json($commande->fresh(['items', 'restaurant', 'user', 'livreur']));
    }

    /**
     * Update GPS location for a specific order.
     * Clients update client_latitude/longitude.
     * Livreurs update driver_latitude/longitude.
     */
    public function updateLocation(Request $request, $id)
    {
        $validated = $request->validate([
            'latitude' => 'required|numeric',
            'longitude' => 'required|numeric'
        ]);

        $user = $request->user();
        $commande = Commande::findOrFail($id);

        if ($user->role === 'client' && $commande->user_id === $user->id) {
            $commande->client_latitude = $validated['latitude'];
            $commande->client_longitude = $validated['longitude'];
            $commande->save();
            return response()->json(['message' => 'Location updated.']);
        }

        if ($user->role === 'livreur' && $commande->livreur_id === $user->id) {
            $commande->driver_latitude = $validated['latitude'];
            $commande->driver_longitude = $validated['longitude'];
            $commande->save();
            return response()->json(['message' => 'Location updated.']);
        }

        return response()->json(['message' => 'Action non autorisée.'], 403);
    }

    /**
     * Submit a rating/review for a delivered order (client only).
     * POST /api/commandes/{id}/review
     */
    public function review(Request $request, $id)
    {
        $validated = $request->validate([
            'rating' => 'required|integer|min:1|max:5',
            'comment' => 'nullable|string|max:1000',
        ]);

        $user = $request->user();
        $commande = Commande::with('review')->findOrFail($id);

        // Ensure the requester is the owner of the order
        if ($commande->user_id !== $user->id) {
            return response()->json(['message' => 'Accès non autorisé.'], 403);
        }

        // Only allow reviews for delivered orders
        if ($commande->statut !== 'livree') {
            return response()->json(['message' => 'Impossible de noter une commande non livrée.'], 422);
        }

        // Prevent double‑review
        if ($commande->review) {
            return response()->json(['message' => 'Commande déjà notée.'], 409);
        }

        $review = Review::create([
            'commande_id' => $commande->id,
            'user_id' => $user->id,
            'rating' => $validated['rating'],
            'comment' => $validated['comment'] ?? null,
        ]);

        return response()->json($review, 201);
    }
}
