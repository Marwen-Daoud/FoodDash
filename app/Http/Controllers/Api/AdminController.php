<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Restaurant;
use App\Models\User;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function allRestaurants()
    {
        $restaurants = Restaurant::with('user')->orderBy('created_at', 'desc')->get();
        return response()->json($restaurants);
    }

    public function updateRestaurant(Request $request, $id)
    {
        $restaurant = Restaurant::findOrFail($id);

        $validated = $request->validate([
            'name'          => 'sometimes|string|max:255',
            'type'          => 'sometimes|string|max:255',
            'description'   => 'nullable|string',
            'image'         => 'nullable|string',
            'cover_image'   => 'nullable|string',
            'opening_hours' => 'nullable|string|max:255',
            'delivery_time' => 'nullable|string|max:255',
            'delivery_fee'  => 'nullable|numeric|min:0',
            'category'      => 'nullable|string|max:100',
            'latitude'      => 'nullable|numeric|between:-90,90',
            'longitude'     => 'nullable|numeric|between:-180,180',
            'is_open'       => 'boolean',
        ]);

        $restaurant->update($validated);

        return response()->json([
            'message' => 'Restaurant modifié avec succès.',
            'restaurant' => $restaurant->fresh()->load('user'),
        ]);
    }

    public function deleteRestaurant($id)
    {
        $restaurant = Restaurant::with('menus', 'commandes')->findOrFail($id);

        $restaurant->menus()->delete();
        $restaurant->commandes()->delete();
        $restaurant->delete();

        return response()->json(['message' => 'Restaurant supprimé avec succès.']);
    }

    public function allLivreurs()
    {
        $livreurs = User::where('role', 'livreur')
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($user) {
                return [
                    'id'            => $user->id,
                    'name'          => $user->name,
                    'email'         => $user->email,
                    'phone'         => $user->phone,
                    'cin'           => $user->cin,
                    'vehicle_type'  => $user->vehicle_type,
                    'delivery_zone' => $user->delivery_zone,
                    'is_approved'   => $user->is_approved,
                    'created_at'    => $user->created_at,
                    'deliveries_count' => $user->livraisons()->count(),
                ];
            });

        return response()->json($livreurs);
    }

    public function updateLivreur(Request $request, $id)
    {
        $livreur = User::where('role', 'livreur')->findOrFail($id);

        $validated = $request->validate([
            'name'          => 'sometimes|string|max:255',
            'email'         => 'sometimes|email|max:255|unique:users,email,' . $id,
            'phone'         => 'nullable|string|max:20',
            'cin'           => 'nullable|string|max:20|unique:users,cin,' . $id,
            'vehicle_type'  => 'nullable|string|max:100',
            'delivery_zone' => 'nullable|string|max:255',
            'is_approved'   => 'boolean',
        ]);

        $livreur->update($validated);

        return response()->json([
            'message' => 'Livreur modifié avec succès.',
            'livreur' => $livreur,
        ]);
    }

    public function deleteLivreur($id)
    {
        $livreur = User::where('role', 'livreur')->findOrFail($id);

        $livreur->livraisons()->update(['livreur_id' => null]);
        $livreur->delete();

        return response()->json(['message' => 'Livreur supprimé avec succès.']);
    }

    public function allUsers()
    {
        $users = User::orderBy('created_at', 'desc')->get()->map(function ($user) {
            return [
                'id'          => $user->id,
                'name'        => $user->name,
                'email'       => $user->email,
                'phone'       => $user->phone,
                'role'        => $user->role,
                'is_approved' => $user->is_approved,
                'created_at'  => $user->created_at,
            ];
        });

        return response()->json($users);
    }

    public function deleteUser($id)
    {
        $user = User::findOrFail($id);

        if ($user->role === 'admin') {
            return response()->json(['message' => 'Impossible de supprimer un administrateur.'], 403);
        }

        if ($user->restaurant) {
            $user->restaurant->menus()->delete();
            $user->restaurant->commandes()->delete();
            $user->restaurant->delete();
        }

        $user->commandes()->update(['user_id' => null]);
        $user->livraisons()->update(['livreur_id' => null]);
        $user->tokens()->delete();
        $user->delete();

        return response()->json(['message' => 'Utilisateur supprimé avec succès.']);
    }
}
