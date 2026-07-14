<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard Livreur | Ahmed B. | FoodDash</title>
    <!-- Google Fonts: Inter -->
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <!-- Tailwind CSS CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                    },
                    colors: {
                        brand: {
                            50: '#fff7ed',
                            100: '#ffedd5',
                            500: '#f97316',
                            600: '#ea580c',
                            700: '#c2410c',
                        }
                    }
                }
            }
        }
    </script>
    <style>
        body {
            font-family: 'Inter', sans-serif;
            background-color: #f9fafb;
            color: #1f2937;
        }
    </style>
</head>
<body class="min-h-screen flex flex-col md:flex-row selection:bg-brand-100 selection:text-brand-700 bg-gray-50/50">

    <!-- Sidebar Navigation -->
    <aside class="w-full md:w-64 bg-gray-900 text-gray-400 flex flex-col justify-between p-6 md:sticky md:top-0 md:h-screen flex-shrink-0">
        <div class="space-y-8">
            <!-- Brand Logo -->
            <div class="flex items-center justify-between">
                <a href="{{ route('fooddash.index') }}" class="flex items-center space-x-2">
                    <span class="text-2xl font-black tracking-tight text-white">
                        Food<span class="text-brand-500">Dash</span>
                    </span>
                </a>
                <span class="text-[10px] bg-emerald-500/10 text-emerald-400 font-extrabold uppercase px-2 py-0.5 rounded border border-emerald-500/20">Livreur</span>
            </div>

            <!-- Navigation Links -->
            <nav class="space-y-1 text-sm font-semibold">
                <a href="#" class="flex items-center space-x-3 px-4 py-3 bg-brand-500 text-white rounded-xl transition-all shadow-md shadow-brand-500/10">
                    <span>🛵</span>
                    <span>Livraisons disponibles</span>
                </a>
                <a href="#active-delivery-section" class="flex items-center space-x-3 px-4 py-3 hover:bg-gray-800 hover:text-white rounded-xl transition-all">
                    <span>📦</span>
                    <span>En cours</span>
                </a>
                <a href="#" class="flex items-center space-x-3 px-4 py-3 hover:bg-gray-800 hover:text-white rounded-xl transition-all">
                    <span>📋</span>
                    <span>Historique</span>
                </a>
            </nav>
        </div>

        <div class="space-y-4 pt-6 border-t border-gray-800 mt-6 md:mt-0">
            <!-- Logout -->
            <a href="{{ route('fooddash.auth') }}" class="flex items-center space-x-3 px-4 py-3 hover:bg-red-950 hover:text-red-400 rounded-xl text-xs font-bold transition-all">
                <span>🚪</span>
                <span>Se déconnecter</span>
            </a>
        </div>
    </aside>

    <!-- Main Content Panel -->
    <main class="flex-grow p-6 sm:p-10 space-y-8 max-w-7xl mx-auto w-full">
        
        <!-- Header -->
        <header class="pb-6 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <h1 class="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">Ahmed B.</h1>
                <p class="text-sm text-gray-400 mt-0.5">Statut de livraison & Opportunités</p>
            </div>
            <!-- Online status switch placeholder -->
            <div class="flex items-center gap-2 bg-emerald-50 text-emerald-800 border border-emerald-100 px-4 py-2 rounded-2xl text-xs font-bold">
                <span class="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
                <span>En service (Disponible)</span>
            </div>
        </header>

        <!-- Stats Counter Section -->
        <section class="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <!-- Stat 1: Deliveries today -->
            <div class="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-2 flex flex-col justify-between hover:shadow-md transition-shadow">
                <span class="text-xs font-bold text-gray-400 uppercase tracking-wider">Livraisons aujourd'hui</span>
                <div class="flex items-baseline space-x-2">
                    <span class="text-3xl font-black text-gray-900" id="stat-count">8</span>
                    <span class="text-xs font-semibold text-emerald-500">+2 par rapport à hier</span>
                </div>
            </div>
            <!-- Stat 2: Today's gains -->
            <div class="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-2 flex flex-col justify-between hover:shadow-md transition-shadow">
                <span class="text-3xl font-black text-gray-900"><span id="stat-earnings">32.000</span> TND</span>
                <span class="text-xs font-semibold text-emerald-500">Pourboires inclus</span>
            </div>
            <!-- Stat 3: Average note -->
            <div class="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-2 flex flex-col justify-between hover:shadow-md transition-shadow">
                <span class="text-xs font-bold text-gray-400 uppercase tracking-wider">Note Moyenne</span>
                <div class="flex items-baseline space-x-2">
                    <span class="text-3xl font-black text-gray-900">⭐ 4.8</span>
                    <span class="text-xs font-semibold text-gray-450">Basé sur 150 avis</span>
                </div>
            </div>
        </section>

        <!-- Main Workspace split -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            <!-- Left: Available Deliveries -->
            <div class="lg:col-span-2 space-y-6">
                <h2 class="font-extrabold text-lg text-gray-900 tracking-tight flex items-center gap-2">
                    <span>⚡</span> Livraisons disponibles
                </h2>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6" id="available-list-container">
                    <!-- Delivery Card 1 -->
                    <div class="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-4 hover:shadow-md hover:-translate-y-0.5 transition-all" id="delivery-card-1">
                        <div class="flex justify-between items-start">
                            <span class="inline-flex px-2.5 py-1 rounded-lg text-xs font-black bg-brand-50 text-brand-600">
                                Gain: 4.500 TND
                            </span>
                            <span class="text-xs font-semibold text-gray-400">⏱ 15 min de trajet</span>
                        </div>
                        
                        <div class="space-y-3 relative pl-4 border-l-2 border-dashed border-gray-200 text-xs">
                            <!-- Restaurant Pickup point -->
                            <div class="relative">
                                <div class="absolute -left-[21px] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gray-900"></div>
                                <p class="font-extrabold text-gray-800">Dar Jerba (Restaurant)</p>
                                <p class="text-gray-400 mt-0.5">Les Berges du Lac 1, Tunis</p>
                            </div>
                            <!-- Customer Dropoff point -->
                            <div class="relative">
                                <div class="absolute -left-[21px] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-brand-500"></div>
                                <p class="font-extrabold text-gray-800">Client: Résidence Les Pins</p>
                                <p class="text-gray-400 mt-0.5">Les Berges du Lac 2, Tunis</p>
                            </div>
                        </div>

                        <div class="flex justify-between items-center text-xs text-gray-500 pt-3 border-t border-gray-50">
                            <span>Distance: 3.5 km</span>
                            <span>Commande #1042</span>
                        </div>

                        <button onclick="acceptDelivery(1, 'Dar Jerba', 'Les Berges du Lac 1', 'Résidence Les Pins, Lac 2', 4.500, '#1042')" class="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl shadow-md transition-colors text-xs">
                            Accepter la course
                        </button>
                    </div>

                    <!-- Delivery Card 2 -->
                    <div class="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-4 hover:shadow-md hover:-translate-y-0.5 transition-all" id="delivery-card-2">
                        <div class="flex justify-between items-start">
                            <span class="inline-flex px-2.5 py-1 rounded-lg text-xs font-black bg-brand-50 text-brand-600">
                                Gain: 5.200 TND
                            </span>
                            <span class="text-xs font-semibold text-gray-400">⏱ 20 min de trajet</span>
                        </div>
                        
                        <div class="space-y-3 relative pl-4 border-l-2 border-dashed border-gray-200 text-xs">
                            <!-- Restaurant Pickup point -->
                            <div class="relative">
                                <div class="absolute -left-[21px] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gray-900"></div>
                                <p class="font-extrabold text-gray-800">Pizza Medina (Restaurant)</p>
                                <p class="text-gray-400 mt-0.5">La Marsa, Tunis</p>
                            </div>
                            <!-- Customer Dropoff point -->
                            <div class="relative">
                                <div class="absolute -left-[21px] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-brand-500"></div>
                                <p class="font-extrabold text-gray-800">Client: Rue de la Plage</p>
                                <p class="text-gray-400 mt-0.5">Sidi Bou Saïd, Tunis</p>
                            </div>
                        </div>

                        <div class="flex justify-between items-center text-xs text-gray-500 pt-3 border-t border-gray-50">
                            <span>Distance: 4.8 km</span>
                            <span>Commande #1043</span>
                        </div>

                        <button onclick="acceptDelivery(2, 'Pizza Medina', 'La Marsa', 'Sidi Bou Saïd', 5.200, '#1043')" class="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl shadow-md transition-colors text-xs">
                            Accepter la course
                        </button>
                    </div>
                </div>
            </div>

            <!-- Right: Active Delivery Panel -->
            <div class="space-y-6" id="active-delivery-section">
                <h2 class="font-extrabold text-lg text-gray-900 tracking-tight">Ma livraison en cours</h2>

                <!-- Active Delivery card container -->
                <div class="bg-white rounded-3xl border border-gray-100 shadow-sm p-6" id="active-card-container">
                    
                    <!-- EMPTY STATE INITIAL -->
                    <div id="active-empty-state" class="text-center py-12 space-y-4">
                        <span class="text-5xl block select-none">📦</span>
                        <p class="text-sm font-semibold text-gray-400 max-w-xs mx-auto">Aucune course en cours. Acceptez une livraison disponible pour démarrer votre tournée.</p>
                    </div>

                    <!-- ACTIVE STATE CONTENT (Hidden by default, shown by JS) -->
                    <div id="active-content-state" class="hidden space-y-6">
                        <div class="flex items-center justify-between pb-3 border-b border-gray-100">
                            <span class="text-xs font-bold text-brand-500 uppercase tracking-widest" id="active-order-id">Commande #1042</span>
                            <span class="bg-purple-100 text-purple-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">En cours</span>
                        </div>

                        <!-- Routing points -->
                        <div class="space-y-5 relative pl-4 border-l-2 border-dashed border-gray-200 text-xs">
                            <!-- Pickup -->
                            <div class="relative">
                                <div class="absolute -left-[21px] top-3 w-2 h-2 rounded-full bg-gray-900"></div>
                                <span class="text-[9px] font-black text-gray-400 uppercase tracking-widest">Étape 1 : Récupération</span>
                                <h4 class="font-extrabold text-gray-900 text-sm mt-0.5" id="active-pickup-name">Dar Jerba</h4>
                                <p class="text-gray-400" id="active-pickup-addr">Les Berges du Lac 1, Tunis</p>
                                <a href="https://maps.google.com" target="_blank" class="inline-block mt-1 text-brand-500 font-bold hover:underline">Ouvrir l'itinéraire ↗</a>
                            </div>

                            <!-- Dropoff -->
                            <div class="relative">
                                <div class="absolute -left-[21px] top-3 w-2 h-2 rounded-full bg-brand-500"></div>
                                <span class="text-[9px] font-black text-gray-400 uppercase tracking-widest">Étape 2 : Domicile client</span>
                                <h4 class="font-extrabold text-gray-900 text-sm mt-0.5" id="active-dropoff-name">Résidence Les Pins</h4>
                                <p class="text-gray-400" id="active-dropoff-addr">Les Berges du Lac 2, Tunis</p>
                            </div>
                        </div>

                        <!-- Cash to collect if Cash on Delivery -->
                        <div class="bg-amber-50 border border-amber-100 rounded-2xl p-4 text-xs space-y-1 text-amber-800">
                            <p class="font-bold">💵 Espèces à percevoir :</p>
                            <p class="text-lg font-black" id="active-cod">40.000 TND</p>
                            <p class="text-amber-600 font-medium">À remettre au restaurant par la suite si nécessaire, ou facturé sur solde.</p>
                        </div>

                        <!-- Complete course button -->
                        <button onclick="completeDelivery()" class="w-full py-4 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl shadow-lg shadow-brand-500/20 active:scale-95 transition-all text-sm">
                            Marquer comme livré
                        </button>
                    </div>

                </div>
            </div>

        </div>
    </main>

    <!-- Interactive script -->
    <script>
        // State
        let activeDelivery = null;
        let todayGains = 32.000;
        let todayCount = 8;

        function acceptDelivery(cardId, pickupName, pickupAddr, dropoffName, gain, orderId) {
            // Remove card from list
            const card = document.getElementById('delivery-card-' + cardId);
            if (card) {
                card.remove();
            }

            // Set state
            activeDelivery = {
                cardId,
                pickupName,
                pickupAddr,
                dropoffName,
                gain,
                orderId
            };

            // Toggle active delivery container UI
            document.getElementById('active-empty-state').classList.add('hidden');
            
            document.getElementById('active-order-id').textContent = 'Commande ' + orderId;
            document.getElementById('active-pickup-name').textContent = pickupName;
            document.getElementById('active-pickup-addr').textContent = pickupAddr;
            document.getElementById('active-dropoff-name').textContent = 'Client : ' + dropoffName;
            
            // Set dynamic cash to collect simulation
            if (orderId === '#1042') {
                document.getElementById('active-cod').textContent = '40.000 TND';
            } else {
                document.getElementById('active-cod').textContent = '28.500 TND';
            }

            document.getElementById('active-content-state').classList.remove('hidden');
        }

        function completeDelivery() {
            if (!activeDelivery) return;

            // Increment stats
            todayCount += 1;
            todayGains += activeDelivery.gain;

            // Update UI stats
            document.getElementById('stat-count').textContent = todayCount;
            document.getElementById('stat-earnings').textContent = todayGains.toFixed(3);

            // Clean active delivery state
            activeDelivery = null;
            document.getElementById('active-content-state').classList.add('hidden');
            document.getElementById('active-empty-state').classList.remove('hidden');

            alert('Félicitations ! Course complétée avec succès. Vos gains ont été mis à jour.');
        }
    </script>
</body>
</html>
