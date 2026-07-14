<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;
use App\Models\User;
use App\Models\Restaurant;

class ScenarioTest extends TestCase
{
    use RefreshDatabase;

    /**
     * Test the full client → restaurant → driver flow.
     */
    public function test_full_order_flow()
    {
        // 1. Register a client user
        $clientData = [
            'name' => 'Client User',
            'email' => 'client@example.com',
            'phone' => '0123456789',
            'address' => '123 Client St',
            'password' => 'secret123',
            'password_confirmation' => 'secret123',
        ];
        $clientRes = $this->postJson('/api/auth/register', $clientData);
        $clientRes->assertStatus(201);
        $clientId = $clientRes->json('user.id');
        $clientUser = User::find($clientId);
        $this->actingAs($clientUser);

        // 2. Register a restaurant owner
        $ownerData = [
            'name' => 'Owner User',
            'email' => 'owner@example.com',
            'phone' => '0987654321',
            'address' => '456 Owner Ave',
            'password' => 'secret123',
            'password_confirmation' => 'secret123',
            'role' => 'restaurant',
            'restaurant_name' => 'Test Bistro',
            'category' => 'French',
        ];
        $ownerRes = $this->postJson('/api/auth/register', $ownerData);
        $ownerRes->assertStatus(201);
        $ownerId = $ownerRes->json('user.id');
        // approve the restaurant
        User::where('id', $ownerId)->update(['is_approved' => true]);
        $restaurant = Restaurant::where('user_id', $ownerId)->first();
        $restaurant->update(['is_open' => true]);
        $restaurantId = $restaurant->id;
        $ownerUser = User::find($ownerId);
        $this->actingAs($ownerUser);

        // 3. Owner creates a menu item
        $menuPayload = [
            'name' => 'Croissant',
            'price' => 2.5,
            'description' => 'Fresh buttery croissant',
        ];
        $menuRes = $this->postJson('/api/menus', $menuPayload);
        $menuRes->assertStatus(201);
        $menuId = $menuRes->json('id');

        // 4. Client fetches restaurants and menus
        $this->actingAs($clientUser);
        $restaurantsRes = $this->getJson('/api/restaurants');
        $restaurantsRes->assertStatus(200);
        $restaurantsRes->assertJsonFragment(['id' => $restaurantId]);
        $menusRes = $this->getJson("/api/restaurants/{$restaurantId}/menus");
        $menusRes->assertStatus(200);
        $menusRes->assertJsonFragment(['id' => $menuId]);

        // 5. Client places an order
        $orderPayload = [
            'restaurant_id' => $restaurantId,
            'adresse' => '123 Delivery St',
            'items' => [
                ['menu_id' => $menuId, 'quantity' => 2],
            ],
            'payment_method' => 'cash',
        ];
        $orderRes = $this->postJson('/api/commandes', $orderPayload);
        $orderRes->assertStatus(201);
        $orderId = $orderRes->json('id');
        $this->assertEquals('en_attente', $orderRes->json('statut'));

        // 6. Owner sees the order
        $this->actingAs($ownerUser);
        $ownerOrdersRes = $this->getJson('/api/mes-commandes');
        $ownerOrdersRes->assertStatus(200);
        $ownerOrdersRes->assertJsonFragment(['id' => $orderId]);

        // 7. Owner progresses the order
        foreach (['acceptee', 'en_preparation', 'prete'] as $next) {
            $statusRes = $this->putJson("/api/commandes/{$orderId}/statut", ['statut' => $next]);
            $statusRes->assertStatus(200);
            $this->assertEquals($next, $statusRes->json('statut'));
        }

        // 8. Register a driver
        $driverData = [
            'name' => 'Driver User',
            'email' => 'driver@example.com',
            'phone' => '0111222333',
            'address' => '789 Driver Rd',
            'password' => 'secret123',
            'password_confirmation' => 'secret123',
            'role' => 'livreur',
            'vehicle_type' => 'bike',
            'delivery_zone' => 'central',
        ];
        $driverRes = $this->postJson('/api/auth/register', $driverData);
        $driverRes->assertStatus(201);
        $driverId = $driverRes->json('user.id');
        $driverUser = User::find($driverId);
        $this->actingAs($driverUser);

        // 9. Driver sees available orders (prete)
        $availableRes = $this->getJson('/api/commandes-disponibles');
        $availableRes->assertStatus(200);
        $availableRes->assertJsonFragment(['id' => $orderId]);

        // 10. Driver accepts the order
        $acceptRes = $this->putJson("/api/commandes/{$orderId}/statut", ['statut' => 'en_livraison']);
        $acceptRes->assertStatus(200);
        $this->assertEquals('en_livraison', $acceptRes->json('statut'));
        $this->assertEquals($driverId, $acceptRes->json('livreur_id'));

        // 11. Driver updates GPS
        $gpsRes = $this->putJson("/api/commandes/{$orderId}/gps", ['lat' => 48.8566, 'lng' => 2.3522]);
        $gpsRes->assertStatus(200);
        $this->assertTrue($gpsRes->json('ok'));

        // 12. Driver marks order delivered
        $deliverRes = $this->putJson("/api/commandes/{$orderId}/statut", ['statut' => 'livree']);
        $deliverRes->assertStatus(200);
        $this->assertEquals('livree', $deliverRes->json('statut'));

        // 13. Client checks final status
        $this->actingAs($clientUser);
        $clientOrderRes = $this->getJson("/api/commandes/{$orderId}");
        $clientOrderRes->assertStatus(200);
        $this->assertEquals('livree', $clientOrderRes->json('statut'));
    }
}
