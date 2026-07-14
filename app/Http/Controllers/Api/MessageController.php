<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Commande;
use Illuminate\Http\Request;

class MessageController extends Controller
{
    /**
     * Return messages for a commande (stub — returns empty for now).
     * Real messaging would use a messages table.
     */
    public function index(Request $request, $id)
    {
        $user     = $request->user();
        $commande = Commande::findOrFail($id);

        $canView = match ($user->role) {
            'client'     => $commande->user_id === $user->id,
            'restaurant' => $user->restaurant?->id === $commande->restaurant_id,
            'livreur'    => $commande->livreur_id === $user->id,
            default      => false,
        };

        if (! $canView) {
            return response()->json(['message' => 'Accès non autorisé.'], 403);
        }

        return response()->json([]);
    }

    /**
     * Store a message (stub).
     */
    public function store(Request $request, $id)
    {
        return response()->json(['message' => 'Message envoyé.'], 201);
    }
}
