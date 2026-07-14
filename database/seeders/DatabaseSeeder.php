<?php

namespace Database\Seeders;

use App\Models\Menu;
use App\Models\Restaurant;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // ─── Demo Users ────────────────────────────────────────────────────────
        $client = User::firstOrCreate(
            ['email' => 'client@fooddash.tn'],
            [
                'name'             => 'Mohamed Ali',
                'phone'            => '+216 50 123 456',
                'address'          => 'Rue du Lac Biwa, Les Berges du Lac 1, Tunis',
                'password'         => Hash::make('password123'),
                'role'             => 'client',
                'is_approved'      => true,
                'email_verified_at' => now(),
            ]
        );

        $restoUser = User::firstOrCreate(
            ['email' => 'resto@fooddash.tn'],
            [
                'name'             => 'Ahmed Jerbi',
                'phone'            => '+216 70 234 567',
                'address'          => 'Avenue Habib Bourguiba, Centre-ville, Tunis',
                'password'         => Hash::make('password123'),
                'role'             => 'restaurant',
                'is_approved'      => true,
                'email_verified_at' => now(),
            ]
        );

        $livreurUser = User::firstOrCreate(
            ['email' => 'livreur@fooddash.tn'],
            [
                'name'             => 'Ahmed Benjemia',
                'phone'            => '+216 55 345 678',
                'address'          => 'Rue de Sidi Bou Saïd, Tunis',
                'password'         => Hash::make('password123'),
                'role'             => 'livreur',
                'is_approved'      => true,
                'email_verified_at' => now(),
            ]
        );

        // Create admin user
        User::firstOrCreate(
            ['email' => 'admin@fooddash.tn'],
            [
                'name'             => 'Admin FoodDash',
                'phone'            => '+216 70 999 999',
                'address'          => 'FoodDash HQ, Tunis',
                'password'         => Hash::make('admin123'),
                'role'             => 'admin',
                'is_approved'      => true,
                'email_verified_at' => now(),
            ]
        );

        // ─── Restaurants & Menus ───────────────────────────────────────────────
        $restaurants = [
            [
                'user_id'       => $restoUser->id,
                'name'          => 'Dar Jerba',
                'type'          => 'Traditionnel',
                'description'   => 'Authentique cuisine tunisienne préparée avec amour depuis 1985.',
                'image'         => 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=600&q=80',
                'cover_image'   => 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=1200&q=80',
                'opening_hours' => '11:30 - 23:00',
                'rating'        => 4.9,
                'delivery_time' => '20-30 min',
                'delivery_fee'  => 2.500,
                'category'      => 'traditionnel',
                'is_open'       => true,
                'tags'          => ['Couscous', 'Brik', 'Plats Traditionnels'],
                'menus'         => [
                    ['name' => 'Couscous Royal',    'price' => 18.5,  'description' => 'Couscous tunisien cuit à la vapeur, servi avec légumes frais, pois chiches et viande tendre.', 'image' => 'https://images.unsplash.com/photo-1630426974270-51d3aebc0649?auto=format&fit=crop&w=400&q=80', 'category' => 'Plat principal'],
                    ['name' => 'Brick au Thon',      'price' => 7.0,   'description' => 'Feuille de Malsouka croustillante garnie de thon, persil, câpres et un œuf coulant.', 'image' => 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=400&q=80', 'category' => 'Entrée'],
                    ['name' => 'Kafteji Tunisien',   'price' => 12.0,  'description' => 'Mélange frit de courgettes, piments, tomates, pommes de terre et œuf frit.', 'image' => 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=400&q=80', 'category' => 'Plat principal'],
                    ['name' => 'Ojja aux Merguez',   'price' => 14.5,  'description' => 'Mijoté épicé de tomates, merguez maison et œufs pochés.', 'image' => '/uploads/menus/ojja_merguez.png', 'category' => 'Plat principal'],
                    ['name' => 'Salade Méchouia',    'price' => 9.0,   'description' => 'Poivrons et tomates grillés, huile d\'olive tunisienne, thon et œufs durs.', 'image' => 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80', 'category' => 'Entrée'],
                    ['name' => 'Lablebi Tunisien',   'price' => 8.5,   'description' => 'Pain rassis, pois chiches chauds, cumin, harissa et huile d\'olive.', 'image' => '/uploads/menus/lablebi_tunisien.png', 'category' => 'Plat principal'],
                ],
            ],
            [
                'user_id'       => null,
                'name'          => 'Pizza Medina',
                'type'          => 'Italien & Tunisien',
                'description'   => 'Pizza fusion avec les saveurs de la Médina de Tunis.',
                'image'         => 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
                'cover_image'   => 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=1200&q=80',
                'opening_hours' => '12:00 - 00:00',
                'rating'        => 4.7,
                'delivery_time' => '15-25 min',
                'delivery_fee'  => 2.500,
                'category'      => 'pizza',
                'is_open'       => true,
                'tags'          => ['Pizza au Thon', 'Merguez', 'Calzone'],
                'menus'         => [
                    ['name' => 'Pizza Margherita',     'price' => 10.0, 'description' => 'Sauce tomate maison, mozzarella fondante, basilic frais.', 'image' => 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=400&q=80', 'category' => 'Plat principal'],
                    ['name' => 'Pizza au Thon',         'price' => 14.0, 'description' => 'Sauce tomate, mozzarella, thon tunisien, olives et câpres.', 'image' => 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=400&q=80', 'category' => 'Plat principal'],
                    ['name' => 'Pizza Merguez',         'price' => 15.5, 'description' => 'Sauce tomate piquante, merguez grillées et œuf coulant.', 'image' => 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=400&q=80', 'category' => 'Plat principal'],
                    ['name' => 'Calzone Tunisienne',    'price' => 13.0, 'description' => 'Pizza pliée farcie de harissa, thon, œuf et fromage râpé.', 'image' => 'https://images.unsplash.com/photo-1544982503-9f984c14501a?auto=format&fit=crop&w=400&q=80', 'category' => 'Plat principal'],
                    ['name' => 'Pizza Quatre Fromages', 'price' => 16.0, 'description' => 'Mozzarella, bleu, gruyère et parmesan.', 'image' => 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80', 'category' => 'Plat principal'],
                ],
            ],
            [
                'user_id'       => null,
                'name'          => 'Sushi Carthage',
                'type'          => 'Asiatique',
                'description'   => 'Les meilleurs sushis de Tunis, préparés avec des ingrédients frais.',
                'image'         => 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80',
                'cover_image'   => 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=1200&q=80',
                'opening_hours' => '12:00 - 23:00',
                'rating'        => 4.8,
                'delivery_time' => '30-40 min',
                'delivery_fee'  => 2.500,
                'category'      => 'sushi',
                'is_open'       => true,
                'tags'          => ['Rolls', 'Maki', 'Noodles', 'Sushis Premium'],
                'menus'         => [
                    ['name' => 'California Rolls',   'price' => 12.5, 'description' => '8 pièces. Crabe, avocat, concombre et sésame.', 'image' => 'https://images.unsplash.com/photo-1583623025817-d180a2221d0a?auto=format&fit=crop&w=400&q=80', 'category' => 'Plat principal'],
                    ['name' => 'Salmon Maki',         'price' => 9.5,  'description' => '6 pièces. Saumon frais et riz vinaigré.', 'image' => 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=400&q=80', 'category' => 'Plat principal'],
                    ['name' => 'Tempura Shrimp',      'price' => 15.0, 'description' => '4 beignets de crevettes géantes croustillants.', 'image' => 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=400&q=80', 'category' => 'Entrée'],
                    ['name' => 'Crunchy Chicken Roll', 'price' => 11.0, 'description' => '8 pièces. Poulet pané, fromage, avocat et teriyaki.', 'image' => 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=400&q=80', 'category' => 'Plat principal'],
                    ['name' => 'Noodles au Poulet',   'price' => 13.5, 'description' => 'Nouilles sautées au wok, légumes et sauce soja.', 'image' => 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=80', 'category' => 'Plat principal'],
                ],
            ],
            [
                'user_id'       => null,
                'name'          => 'Burger Bardo',
                'type'          => 'Fast-Food',
                'description'   => 'Burgers gourmets préparés avec du bœuf pur jus local.',
                'image'         => 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
                'cover_image'   => 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=80',
                'opening_hours' => '11:00 - 02:00',
                'rating'        => 4.6,
                'delivery_time' => '10-20 min',
                'delivery_fee'  => 2.500,
                'category'      => 'burger',
                'is_open'       => true,
                'tags'          => ['Burgers Gourmets', 'Double Smash', 'Frites'],
                'menus'         => [
                    ['name' => 'Classic Beef Burger',   'price' => 11.5, 'description' => 'Pain brioché, steak 150g, cheddar, laitue, tomates et sauce signature.', 'image' => 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80', 'category' => 'Plat principal'],
                    ['name' => 'Double Smash Burger',   'price' => 15.0, 'description' => 'Deux steaks smashés, double cheddar, oignons caramélisés.', 'image' => 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=400&q=80', 'category' => 'Plat principal'],
                    ['name' => 'Crispy Chicken Burger', 'price' => 13.0, 'description' => 'Poulet pané aux épices, mayo moutardée et choux rouge.', 'image' => 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=400&q=80', 'category' => 'Plat principal'],
                    ['name' => 'Cheese Lovers Burger',  'price' => 14.0, 'description' => 'Steak, cheddar, mozzarella panée et sauce cheddar chaude.', 'image' => 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=400&q=80', 'category' => 'Plat principal'],
                    ['name' => 'Frites Maison',          'price' => 4.5,  'description' => 'Pommes de terre locales coupées à la main, double bain de friture.', 'image' => 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=400&q=80', 'category' => 'Accompagnement'],
                ],
            ],
        ];

        foreach ($restaurants as $data) {
            $menusData = $data['menus'];
            unset($data['menus']);

            $restaurant = Restaurant::firstOrCreate(
                ['name' => $data['name']],
                $data
            );

            foreach ($menusData as $menuItem) {
                Menu::firstOrCreate(
                    ['restaurant_id' => $restaurant->id, 'name' => $menuItem['name']],
                    array_merge($menuItem, ['restaurant_id' => $restaurant->id, 'is_available' => true])
                );
            }
        }

        $this->command->info('✅ Seeding complete! Demo accounts:');
        $this->command->info('   client@fooddash.tn   / password123  (Client)');
        $this->command->info('   resto@fooddash.tn    / password123  (Restaurant)');
        $this->command->info('   livreur@fooddash.tn  / password123  (Livreur)');
    }
}
