<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Favorite;
use App\Models\Restaurant;
use App\Models\Menu;
use Illuminate\Http\Request;

class FavoriteController extends Controller
{
    /**
     * List the authenticated user's favorites.
     */
    public function index(Request $request)
    {
        $user = $request->user();
        $favorites = $user->favorites()->with('favoritable')->get();
        return response()->json($favorites);
    }

    /**
     * Add a restaurant or menu to favorites.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'type' => 'required|in:restaurant,menu',
            'id'   => 'required|integer',
        ]);
        $user = $request->user();
        $model = $validated['type'] === 'restaurant' ? Restaurant::class : Menu::class;
        $favoritable = $model::findOrFail($validated['id']);
        $favorite = Favorite::firstOrCreate([
            'user_id' => $user->id,
            'favoritable_id' => $favoritable->id,
            'favoritable_type' => $model,
        ]);
        return response()->json($favorite, 201);
    }

    /**
     * Remove a favorite.
     */
    public function destroy(Request $request, $id)
    {
        $user = $request->user();
        $favorite = Favorite::where('id', $id)->where('user_id', $user->id)->firstOrFail();
        $favorite->delete();
        return response()->json(['message' => 'Supprimé']);
    }
}
