<?php

use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\ApprovalController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CommandeController;
use App\Http\Controllers\Api\MessageController;
use App\Http\Controllers\Api\MenuController;
use App\Http\Controllers\Api\RestaurantController;
use App\Http\Controllers\Api\CouponController;
use App\Http\Controllers\Api\FavoriteController;
use App\Http\Controllers\Api\SearchController;
use App\Http\Controllers\Api\AnalyticsController;
use App\Http\Controllers\Api\OrderCancelController;
use App\Http\Controllers\Api\UploadController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Public Routes — No authentication required
|--------------------------------------------------------------------------
*/
Route::get('/restaurants', [RestaurantController::class, 'index']);
Route::get('/restaurants/{id}', [RestaurantController::class, 'show']);
Route::get('/restaurants/{id}/menus', [RestaurantController::class, 'menus']);
Route::get('/search', [SearchController::class, 'search']);

/*
|--------------------------------------------------------------------------
| Auth Routes — Register & Login
|--------------------------------------------------------------------------
*/
Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login', [AuthController::class, 'login']);
Route::post('/auth/forgot-password', [AuthController::class, 'forgotPassword']);
Route::post('/auth/reset-password', [AuthController::class, 'resetPassword']);

/*
|--------------------------------------------------------------------------
| Email Verification — signed route (no auth: no token needed)
|--------------------------------------------------------------------------
*/
Route::get('/auth/verify-email/{id}/{hash}', [AuthController::class, 'verifyEmail'])
    ->name('verification.verify');

/*
|--------------------------------------------------------------------------
| Protected Routes — Require valid Sanctum token
|--------------------------------------------------------------------------
*/
Route::middleware('auth:sanctum')->group(function () {

    // Upload
    Route::post('/upload', [UploadController::class, 'upload']);

    // Auth utilities
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/me', [AuthController::class, 'me']);
    Route::put('/auth/me', [AuthController::class, 'updateProfile']);
    Route::post('/auth/email/resend', [AuthController::class, 'resendVerification']);

    // Client: place order & view own order
    Route::middleware('role:client')->group(function () {
        Route::post('/commandes', [CommandeController::class, 'store']);
        Route::get('/client/commandes', [CommandeController::class, 'mesCommandesClient']);
        Route::post('/commandes/{id}/review', [CommandeController::class, 'review']);
        Route::post('/commandes/{id}/cancel', [OrderCancelController::class, 'cancel']);
        Route::post('/coupons/apply', [CouponController::class, 'apply']);
        Route::get('/favorites', [FavoriteController::class, 'index']);
        Route::post('/favorites', [FavoriteController::class, 'store']);
        Route::delete('/favorites/{id}', [FavoriteController::class, 'destroy']);
    });

    // Any auth user can view an order and its messages
    Route::get('/commandes/{id}', [CommandeController::class, 'show']);
    Route::get('/commandes/{id}/messages', [MessageController::class, 'index']);

    // Restaurant: manage orders and menu
    Route::middleware('role:restaurant')->group(function () {
        Route::get('/mes-commandes', [CommandeController::class, 'mesCommandes']);
        Route::post('/restaurants', [RestaurantController::class, 'store']);
        Route::post('/menus', [MenuController::class, 'store']);
        Route::put('/menus/{id}', [MenuController::class, 'update']);
        Route::delete('/menus/{id}', [MenuController::class, 'destroy']);
    });

    // Livreur: view available deliveries
    Route::middleware('role:livreur')->group(function () {
        Route::get('/commandes-disponibles', [CommandeController::class, 'commandesDisponibles']);
    });

    // Status update: both restaurant and livreur can update (controller enforces which transitions)
    Route::middleware('role:restaurant,livreur')->group(function () {
        Route::put('/commandes/{id}/statut', [CommandeController::class, 'updateStatut']);
    });

    // GPS update: livreur only
    Route::middleware('role:livreur')->group(function () {
        Route::put('/commandes/{id}/gps', [CommandeController::class, 'updateGps']);
    });

    // Location & Messages: Both client and livreur can update location and send messages
    Route::middleware('role:client,livreur')->group(function () {
        Route::put('/commandes/{id}/location', [CommandeController::class, 'updateLocation']);
        Route::post('/commandes/{id}/messages', [MessageController::class, 'store']);
    });

    // Admin: Full management
    Route::middleware('role:admin')->group(function () {
        Route::get('/admin/restaurants/pending', [ApprovalController::class, 'pendingRestaurants']);
        Route::post('/admin/restaurants/{userId}/approve', [ApprovalController::class, 'approveRestaurant']);
        Route::post('/admin/restaurants/{userId}/reject', [ApprovalController::class, 'rejectRestaurant']);
        Route::get('/admin/restaurants/{userId}/approval-status', [ApprovalController::class, 'getRestaurantApprovalStatus']);
        Route::get('/admin/pending-livreurs', [ApprovalController::class, 'pendingLivreurs']);
        Route::post('/admin/livreurs/{userId}/approve', [ApprovalController::class, 'approveLivreur']);
        Route::post('/admin/livreurs/{userId}/reject', [ApprovalController::class, 'rejectLivreur']);
        Route::get('/admin/analytics', [AnalyticsController::class, 'dashboard']);

        // Admin: manage all restaurants
        Route::get('/admin/restaurants', [AdminController::class, 'allRestaurants']);
        Route::put('/admin/restaurants/{id}', [AdminController::class, 'updateRestaurant']);
        Route::delete('/admin/restaurants/{id}', [AdminController::class, 'deleteRestaurant']);

        // Admin: manage livreurs
        Route::get('/admin/livreurs', [AdminController::class, 'allLivreurs']);
        Route::put('/admin/livreurs/{id}', [AdminController::class, 'updateLivreur']);
        Route::delete('/admin/livreurs/{id}', [AdminController::class, 'deleteLivreur']);

        // Admin: all users
        Route::get('/admin/users', [AdminController::class, 'allUsers']);
        Route::delete('/admin/users/{id}', [AdminController::class, 'deleteUser']);
    });
});
