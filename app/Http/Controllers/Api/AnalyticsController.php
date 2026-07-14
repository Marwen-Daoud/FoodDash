<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Commande;
use App\Models\Restaurant;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AnalyticsController extends Controller
{
    /**
     * Return high‑level stats for the admin dashboard.
     */
    public function dashboard()
    {
        $totalOrders = Commande::count();
        $totalRevenue = Commande::sum('total');
        $ordersByStatus = Commande::select('statut', DB::raw('count(*) as cnt'))
            ->groupBy('statut')
            ->pluck('cnt', 'statut');
        $topRestaurants = Restaurant::withCount(['commandes' => function ($q) {
            $q->where('statut', 'livree');
        }])->orderBy('commandes_count', 'desc')->take(5)->get(['id', 'name', 'commandes_count']);

        return response()->json([
            'totalOrders' => $totalOrders,
            'totalRevenue' => $totalRevenue,
            'ordersByStatus' => $ordersByStatus,
            'topRestaurants' => $topRestaurants,
        ]);
    }
}
?>
