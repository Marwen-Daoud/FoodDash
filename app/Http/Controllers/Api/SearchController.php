<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Restaurant;
use App\Models\Menu;
use Illuminate\Http\Request;

class SearchController extends Controller
{
    /**
     * Simple search across restaurants and menus (public).
     */
    public function search(Request $request)
    {
        $q = $request->query('q', '');
        $restaurants = Restaurant::where('is_open', true)
            ->where(function ($query) use ($q) {
                $query->where('name', 'LIKE', "%$q%")
                      ->orWhere('type', 'LIKE', "%$q%")
                      ->orWhere('tags', 'LIKE', "%$q%");
            })->take(10)->get();

        $menus = Menu::where('is_available', true)
            ->where('name', 'LIKE', "%$q%")
            ->take(10)
            ->get();

        return response()->json([
            'restaurants' => $restaurants,
            'menus' => $menus,
        ]);
    }
}
?>
