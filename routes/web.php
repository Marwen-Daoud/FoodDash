<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\FoodDashController;

Route::get('/', [FoodDashController::class, 'index'])->name('fooddash.index');
Route::get('/restaurants', [FoodDashController::class, 'restaurants'])->name('fooddash.restaurants');
Route::get('/restaurant/{id?}', [FoodDashController::class, 'restaurant'])->name('fooddash.restaurant');
Route::get('/panier', [FoodDashController::class, 'panier'])->name('fooddash.panier');
Route::get('/suivi', [FoodDashController::class, 'suivi'])->name('fooddash.suivi');
Route::get('/auth', [FoodDashController::class, 'auth'])->name('fooddash.auth');
Route::get('/dashboard-restaurant', [FoodDashController::class, 'dashboardRestaurant'])->name('fooddash.dashboard-restaurant');
Route::get('/dashboard-livreur', [FoodDashController::class, 'dashboardLivreur'])->name('fooddash.dashboard-livreur');
Route::get('/about',function(){
    return '<h2>about</h2>';
});

// Catch-all for SPA routes — must be last
Route::get('/{any}', function () {
    return view('app');
})->where('any', '.*');

