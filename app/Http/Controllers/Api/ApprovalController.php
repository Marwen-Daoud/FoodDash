<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;

class ApprovalController extends Controller
{
    /**
     * List pending restaurant approvals.
     * Admin only.
     */
    public function pendingRestaurants(Request $request)
    {
        $pending = User::where('role', 'restaurant')
            ->where('is_approved', false)
            ->with('restaurant')
            ->get();

        return response()->json($pending);
    }

    /**
     * Approve a restaurant.
     * Admin only.
     */
    public function approveRestaurant(Request $request, $userId)
    {
        $user = User::where('role', 'restaurant')
            ->where('is_approved', false)
            ->findOrFail($userId);

        $user->update([
            'is_approved' => true,
            'approval_reason' => null,
        ]);

        // Open restaurant when approved
        if ($user->restaurant) {
            $user->restaurant->update(['is_open' => true]);
        }

        return response()->json([
            'message' => 'Restaurant approuvé avec succès.',
            'user' => $user->load('restaurant'),
        ]);
    }

    /**
     * Reject a restaurant.
     * Admin only.
     */
    public function rejectRestaurant(Request $request, $userId)
    {
        $validated = $request->validate([
            'reason' => 'required|string|max:500',
        ]);

        $user = User::where('role', 'restaurant')
            ->where('is_approved', false)
            ->findOrFail($userId);

        $user->update([
            'is_approved' => false,
            'approval_reason' => $validated['reason'],
        ]);

        return response()->json([
            'message' => 'Restaurant rejeté.',
            'user' => $user,
        ]);
    }

    /**
     * Get approval details for a restaurant.
     */
    public function getRestaurantApprovalStatus(Request $request, $userId)
    {
        $user = User::where('role', 'restaurant')
            ->findOrFail($userId);

        return response()->json([
            'is_approved' => $user->is_approved,
            'approval_reason' => $user->approval_reason,
            'restaurant' => $user->restaurant,
        ]);
    }

    /**
     * List pending livreur approvals.
     */
    public function pendingLivreurs()
    {
        $pending = User::where('role', 'livreur')
            ->where('is_approved', false)
            ->get();

        return response()->json($pending);
    }

    /**
     * Approve a livreur.
     */
    public function approveLivreur($userId)
    {
        $user = User::where('role', 'livreur')
            ->where('is_approved', false)
            ->findOrFail($userId);

        $user->update([
            'is_approved' => true,
            'approval_reason' => null,
        ]);

        return response()->json([
            'message' => 'Livreur approuvé avec succès.',
            'user' => $user,
        ]);
    }

    /**
     * Reject a livreur.
     */
    public function rejectLivreur(Request $request, $userId)
    {
        $validated = $request->validate([
            'reason' => 'required|string|max:500',
        ]);

        $user = User::where('role', 'livreur')
            ->where('is_approved', false)
            ->findOrFail($userId);

        $user->update([
            'is_approved' => false,
            'approval_reason' => $validated['reason'],
        ]);

        return response()->json([
            'message' => 'Livreur rejeté.',
            'user' => $user,
        ]);
    }
}
