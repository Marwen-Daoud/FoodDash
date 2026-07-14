<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class FoodDashController extends Controller
{
    /**
     * Page d'accueil
     */
    public function index()
    {
        return view('app');
    }

    /**
     * Liste des restaurants
     */
    public function restaurants()
    {
        return view('app');
    }

    /**
     * Menu d'un restaurant
     */
    public function restaurant()
    {
        return view('app');
    }

    /**
     * Mon panier
     */
    public function panier()
    {
        return view('app');
    }

    /**
     * Suivi de commande
     */
    public function suivi()
    {
        return view('app');
    }

    /**
     * Page de Connexion / Inscription
     */
    public function auth()
    {
        return view('app');
    }

    /**
     * Dashboard Gérant Restaurant
     */
    public function dashboardRestaurant()
    {
        return view('app');
    }

    /**
     * Dashboard Livreur
     */
    public function dashboardLivreur()
    {
        return view('app');
    }
}
