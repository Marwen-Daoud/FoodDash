<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Restaurant;
use Illuminate\Http\Request;

class RestaurantController extends Controller
{
    /**
     * List all open restaurants.
     * Public endpoint.
     */
    public function index()
    {
        $restaurants = Restaurant::where('is_open', true)
            ->with(['reviews' => function ($query) {
                $query->orderBy('reviews.created_at', 'desc')->with('user')->limit(1);
            }])
            ->withCount('reviews')
            ->withAvg('reviews', 'rating')
            ->orderBy('rating', 'desc')
            ->get();

        return response()->json($restaurants);
    }

    /**
     * Show a single restaurant with its menu.
     * Public endpoint.
     */
    public function show($id)
    {
        $restaurant = Restaurant::with(['menus' => function ($query) {
            $query->where('is_available', true);
        }, 'reviews.user'])
            ->withCount('reviews')
            ->withAvg('reviews', 'rating')
            ->findOrFail($id);

        return response()->json($restaurant);
    }

    /**
     * Show only the menus for a restaurant.
     * Public endpoint.
     */
    public function menus($id)
    {
        $restaurant = Restaurant::findOrFail($id);
        $menus = $restaurant->menus()->where('is_available', true)->get();

        return response()->json($menus);
    }

    /**
     * Create or update the restaurant profile for the authenticated restaurant user.
     * Restaurant role only.
     */
    public function store(Request $request)
    {
        $user = $request->user();

        $validated = $request->validate([
            'name'          => 'required|string|max:255',
            'type'          => 'required|string|max:100',
            'description'   => 'nullable|string',
            'image'         => 'nullable|string',
            'cover_image'   => 'nullable|string',
            'opening_hours' => 'nullable|string|max:50',
            'delivery_time' => 'nullable|string|max:50',
            'delivery_fee'  => 'nullable|numeric|min:0',
            'category'      => 'nullable|string|max:100',
            'tags'          => 'nullable|array',
            'latitude'      => 'nullable|numeric|between:-90,90',
            'longitude'     => 'nullable|numeric|between:-180,180',
        ]);

        $restaurant = Restaurant::updateOrCreate(
            ['user_id' => $user->id],
            array_merge($validated, ['user_id' => $user->id, 'is_open' => true])
        );

        return response()->json($restaurant, 201);
    }
}
