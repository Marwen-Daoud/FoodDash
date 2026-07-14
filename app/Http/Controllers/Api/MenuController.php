<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Menu;
use App\Models\Restaurant;
use Illuminate\Http\Request;

class MenuController extends Controller
{
    /**
     * Create a new menu item.
     * Restaurant role only.
     */
    public function store(Request $request)
    {
        $user = $request->user();
        $restaurant = $user->restaurant;

        if (!$restaurant) {
            return response()->json(['message' => 'Aucun restaurant associé à ce compte.'], 404);
        }

        $validated = $request->validate([
            'name'        => 'required|string|max:255',
            'description' => 'nullable|string',
            'price'       => 'required|numeric|min:0',
            'image'       => 'nullable|string',
            'category'    => 'nullable|string|max:100',
        ]);

        $menu = $restaurant->menus()->create($validated);

        return response()->json($menu, 201);
    }

    /**
     * Update an existing menu item.
     * Restaurant role only — must own the restaurant.
     */
    public function update(Request $request, $id)
    {
        $user = $request->user();
        $restaurant = $user->restaurant;

        if (!$restaurant) {
            return response()->json(['message' => 'Aucun restaurant associé à ce compte.'], 404);
        }

        $menu = Menu::where('id', $id)
            ->where('restaurant_id', $restaurant->id)
            ->firstOrFail();

        $validated = $request->validate([
            'name'         => 'sometimes|string|max:255',
            'description'  => 'nullable|string',
            'price'        => 'sometimes|numeric|min:0',
            'image'        => 'nullable|string',
            'category'     => 'nullable|string|max:100',
            'is_available' => 'sometimes|boolean',
        ]);

        $menu->update($validated);

        return response()->json($menu);
    }

    /**
     * Delete a menu item.
     * Restaurant role only — must own the restaurant.
     */
    public function destroy(Request $request, $id)
    {
        $user = $request->user();
        $restaurant = $user->restaurant;

        if (!$restaurant) {
            return response()->json(['message' => 'Aucun restaurant associé à ce compte.'], 404);
        }

        $menu = Menu::where('id', $id)
            ->where('restaurant_id', $restaurant->id)
            ->firstOrFail();

        $menu->delete();

        return response()->json(['message' => 'Plat supprimé avec succès.']);
    }
}
