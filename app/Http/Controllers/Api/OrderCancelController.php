<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Commande;
use Illuminate\Http\Request;

class OrderCancelController extends Controller
{
    /**
     * Cancel an order (client only).
     */
    public function cancel(Request $request, $id)
    {
        $validated = $request->validate([
            'reason' => 'required|string|max:255',
        ]);

        $user = $request->user();
        $commande = Commande::findOrFail($id);

        if ($user->role !== 'client' || $commande->user_id !== $user->id) {
            return response()->json(['message' => 'Accès non autorisé.'], 403);
        }

        if (! in_array($commande->statut, ['en_attente', 'acceptee'])) {
            return response()->json(['message' => 'Impossible d\'annuler cette commande à ce stade.'], 422);
        }

        $commande->statut = 'annulee';
        $commande->cancellation_reason = $validated['reason'];
        $commande->cancelled_at = now();
        $commande->save();

        // TODO: integrate payment gateway refund if needed
        return response()->json(['message' => 'Commande annulée.'], 200);
    }
}
?>