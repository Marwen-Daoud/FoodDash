@extends('layouts.fooddash')

@section('title', 'Suivi Commande #1042 | FoodDash')

@section('content')
    <main class="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-12">
        <!-- Title and quick info -->
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
                <span class="text-xs font-bold text-brand-500 uppercase tracking-widest">Suivi de commande</span>
                <h1 class="text-3xl font-extrabold text-gray-900 tracking-tight mt-1">Commande #1042</h1>
                <p class="text-sm text-gray-400 mt-1">Passée le 18 Juin 2026 à 11:45</p>
            </div>
            <div class="bg-emerald-50 text-emerald-800 border border-emerald-100 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold flex items-center gap-2">
                <span class="relative flex h-3 w-3">
                    <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span class="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <span>Votre commande est en route !</span>
            </div>
        </div>

        <!-- Horizontal Progress Stepper -->
        <div class="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8">
            <div class="hidden lg:flex items-center justify-between relative">
                <!-- Line background -->
                <div class="absolute left-8 right-8 top-1/2 h-1 bg-gray-100 -translate-y-1/2 -z-10"></div>
                <div class="absolute left-8 w-[80%] top-1/2 h-1 bg-brand-500 -translate-y-1/2 -z-10 transition-all duration-500"></div>

                <!-- Steps -->
                <!-- Step 1: En attente -->
                <div class="flex flex-col items-center space-y-2 bg-white px-2">
                    <div class="w-10 h-10 rounded-full bg-brand-500 text-white flex items-center justify-center font-bold text-sm shadow-md shadow-brand-500/20">✔</div>
                    <span class="text-xs font-bold text-gray-800">En attente</span>
                </div>
                <!-- Step 2: Acceptée -->
                <div class="flex flex-col items-center space-y-2 bg-white px-2">
                    <div class="w-10 h-10 rounded-full bg-brand-500 text-white flex items-center justify-center font-bold text-sm shadow-md shadow-brand-500/20">✔</div>
                    <span class="text-xs font-bold text-gray-800">Acceptée</span>
                </div>
                <!-- Step 3: En préparation -->
                <div class="flex flex-col items-center space-y-2 bg-white px-2">
                    <div class="w-10 h-10 rounded-full bg-brand-500 text-white flex items-center justify-center font-bold text-sm shadow-md shadow-brand-500/20">✔</div>
                    <span class="text-xs font-bold text-gray-800">En préparation</span>
                </div>
                <!-- Step 4: Prête -->
                <div class="flex flex-col items-center space-y-2 bg-white px-2">
                    <div class="w-10 h-10 rounded-full bg-brand-500 text-white flex items-center justify-center font-bold text-sm shadow-md shadow-brand-500/20">✔</div>
                    <span class="text-xs font-bold text-gray-800">Prête</span>
                </div>
                <!-- Step 5: En livraison (Active) -->
                <div class="flex flex-col items-center space-y-2 bg-white px-2">
                    <div class="w-10 h-10 rounded-full bg-brand-500 text-white flex items-center justify-center font-bold text-sm shadow-md shadow-brand-500/20 animate-bounce">
                        🛵
                    </div>
                    <span class="text-xs font-bold text-brand-500">En livraison</span>
                </div>
                <!-- Step 6: Livrée -->
                <div class="flex flex-col items-center space-y-2 bg-white px-2">
                    <div class="w-10 h-10 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center font-bold text-sm">6</div>
                    <span class="text-xs font-medium text-gray-400">Livrée</span>
                </div>
            </div>

            <!-- Vertical Timeline (for mobile/tablet screens) -->
            <div class="lg:hidden space-y-6">
                <div class="flex gap-4">
                    <div class="flex flex-col items-center">
                        <div class="w-8 h-8 rounded-full bg-brand-500 text-white flex items-center justify-center text-xs font-bold shadow-md">✔</div>
                        <div class="w-0.5 h-10 bg-brand-500"></div>
                    </div>
                    <div class="pt-0.5">
                        <h3 class="text-sm font-bold text-gray-800">Commande reçue & acceptée</h3>
                        <p class="text-xs text-gray-400 mt-0.5">Le restaurant prépare vos ingrédients</p>
                    </div>
                </div>
                <div class="flex gap-4">
                    <div class="flex flex-col items-center">
                        <div class="w-8 h-8 rounded-full bg-brand-500 text-white flex items-center justify-center text-xs font-bold shadow-md">✔</div>
                        <div class="w-0.5 h-10 bg-brand-500"></div>
                    </div>
                    <div class="pt-0.5">
                        <h3 class="text-sm font-bold text-gray-800">Plat préparé et emballé</h3>
                        <p class="text-xs text-gray-400 mt-0.5">La commande a été remise au livreur</p>
                    </div>
                </div>
                <div class="flex gap-4">
                    <div class="flex flex-col items-center">
                        <div class="w-8 h-8 rounded-full bg-brand-500 text-white flex items-center justify-center text-xs font-bold shadow-md animate-pulse">🛵</div>
                        <div class="w-0.5 h-10 bg-gray-200"></div>
                    </div>
                    <div class="pt-0.5">
                        <h3 class="text-sm font-bold text-brand-500">Commande en cours de livraison</h3>
                        <p class="text-xs text-gray-400 mt-0.5">Ahmed B. se dirige vers votre domicile</p>
                    </div>
                </div>
                <div class="flex gap-4">
                    <div class="flex flex-col items-center">
                        <div class="w-8 h-8 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center text-xs font-medium">4</div>
                    </div>
                    <div class="pt-0.5">
                        <h3 class="text-sm font-medium text-gray-400">Livrée</h3>
                        <p class="text-xs text-gray-300 mt-0.5">Prévu pour bientôt</p>
                    </div>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            <!-- Map and Estimate (Left column) -->
            <div class="lg:col-span-2 space-y-6">
                <!-- Estimate Card -->
                <div class="bg-gradient-to-br from-brand-500 to-brand-600 text-white rounded-3xl p-6 sm:p-8 shadow-xl shadow-brand-500/20 relative overflow-hidden">
                    <div class="absolute right-0 top-0 text-white/10 text-9xl font-black -translate-y-8 translate-x-8 select-none">15</div>
                    <div class="relative space-y-4">
                        <span class="text-xs uppercase tracking-widest text-brand-100 font-bold bg-white/10 px-3 py-1 rounded-full">Temps estimé</span>
                        <h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight">Livraison dans 15 min</h2>
                        <p class="text-sm text-brand-100 max-w-sm">Le livreur se déplace actuellement sur l'Avenue principale à environ 2.4 km de vous.</p>
                    </div>
                </div>

                <!-- Map Mockup -->
                <div class="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden h-80 sm:h-96 relative">
                    <!-- Custom simulated SVG map of Berges du Lac 1 -->
                    <div class="absolute inset-0 bg-slate-100">
                        <svg class="w-full h-full opacity-60" xmlns="http://www.w3.org/2000/svg">
                            <line x1="100" y1="0" x2="100" y2="400" stroke="#cbd5e1" stroke-width="8" />
                            <line x1="300" y1="0" x2="300" y2="400" stroke="#cbd5e1" stroke-width="12" />
                            <line x1="500" y1="0" x2="500" y2="400" stroke="#cbd5e1" stroke-width="8" />
                            <line x1="0" y1="150" x2="800" y2="150" stroke="#cbd5e1" stroke-width="14" />
                            <line x1="0" y1="300" x2="800" y2="300" stroke="#cbd5e1" stroke-width="8" />
                            
                            <!-- Delivery Path -->
                            <path d="M 300 300 L 300 150 L 500 150" fill="none" stroke="#f97316" stroke-width="6" stroke-dasharray="10 6" class="animate-[dash_10s_linear_infinite]" />
                        </svg>

                        <!-- Marker: Restaurant (Dar Jerba) -->
                        <div class="absolute left-[300px] top-[300px] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                            <div class="bg-gray-900 text-white text-[10px] font-bold py-1 px-2.5 rounded-lg shadow-md mb-1 whitespace-nowrap">Dar Jerba</div>
                            <div class="w-6 h-6 rounded-full bg-gray-900 border-2 border-white flex items-center justify-center shadow-lg">🍳</div>
                        </div>

                        <!-- Marker: Home (Lac 1) -->
                        <div class="absolute left-[500px] top-[150px] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                            <div class="bg-brand-500 text-white text-[10px] font-bold py-1 px-2.5 rounded-lg shadow-md mb-1 whitespace-nowrap">Chez vous</div>
                            <div class="w-6 h-6 rounded-full bg-brand-500 border-2 border-white flex items-center justify-center shadow-lg text-white">🏠</div>
                        </div>

                        <!-- Marker: Driver (Ahmed B.) -->
                        <div class="absolute left-[380px] top-[150px] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center animate-pulse">
                            <div class="bg-brand-100 text-brand-700 text-[9px] font-black py-0.5 px-1.5 rounded shadow mb-1 whitespace-nowrap">Ahmed (🛵)</div>
                            <div class="w-8 h-8 rounded-full bg-white border-2 border-brand-500 flex items-center justify-center shadow-xl">
                                👨‍✈️
                            </div>
                        </div>
                    </div>
                    
                    <!-- Floating GPS Status -->
                    <div class="absolute bottom-4 left-4 bg-white/90 backdrop-blur border border-gray-100 py-2.5 px-4 rounded-xl shadow-md flex items-center space-x-2">
                        <span class="h-2 w-2 rounded-full bg-brand-500 animate-ping"></span>
                        <span class="text-xs font-bold text-gray-800">Signal GPS actif</span>
                    </div>
                </div>
            </div>

            <!-- Right Column (Driver and details) -->
            <div class="space-y-6">
                <!-- Livreur Card -->
                <div class="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-6">
                    <h2 class="font-extrabold text-sm text-gray-400 uppercase tracking-widest">Livreur assigné</h2>
                    
                    <div class="flex items-center gap-4">
                        <img src="https://picsum.photos/100/100?random=50" alt="Ahmed B. Driver Avatar" class="w-14 h-14 rounded-2xl object-cover bg-gray-50 flex-shrink-0 border border-gray-100 shadow-sm">
                        <div>
                            <h3 class="font-extrabold text-gray-900 text-base">Ahmed B.</h3>
                            <p class="text-xs text-yellow-500 font-bold flex items-center gap-1 mt-0.5">
                                ⭐ 4.8 <span class="text-gray-400 font-medium">(43 livraisons)</span>
                            </p>
                            <p class="text-xs text-gray-400 mt-1">Moto - Peugeot 103 Orange</p>
                        </div>
                    </div>

                    <!-- Actions -->
                    <div class="flex items-center gap-3 pt-2">
                        <a href="tel:+21698000000" class="flex-grow text-center py-3 bg-brand-50 hover:bg-brand-100 text-brand-600 font-bold rounded-xl text-xs transition-colors">
                            📞 Appeler (+216 98 *** *89)
                        </a>
                        <button class="bg-gray-50 hover:bg-gray-100 p-3 rounded-xl text-gray-500 transition-colors">
                            💬 Message
                        </button>
                    </div>
                </div>

                <!-- Order items summary -->
                <div class="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-6">
                    <h2 class="font-extrabold text-sm text-gray-400 uppercase tracking-widest">Détails de la commande</h2>
                    
                    <!-- Items -->
                    <div class="space-y-4 text-sm font-medium">
                        <div class="flex justify-between items-baseline">
                            <div class="truncate pr-4">
                                <span class="text-gray-400">1x</span> <span class="text-gray-800">Couscous Royal</span>
                            </div>
                            <span class="text-gray-900 flex-shrink-0">18.500 TND</span>
                        </div>
                        <div class="flex justify-between items-baseline">
                            <div class="truncate pr-4">
                                <span class="text-gray-400">1x</span> <span class="text-gray-800">Brick au Thon</span>
                            </div>
                            <span class="text-gray-900 flex-shrink-0">7.000 TND</span>
                        </div>
                        <div class="flex justify-between items-baseline">
                            <div class="truncate pr-4">
                                <span class="text-gray-400">1x</span> <span class="text-gray-800">Kafteji Tunisien</span>
                            </div>
                            <span class="text-gray-900 flex-shrink-0">12.000 TND</span>
                        </div>
                        <hr class="border-gray-100">
                        <div class="flex justify-between text-xs text-gray-400">
                            <span>Sous-total</span>
                            <span>37.500 TND</span>
                        </div>
                        <div class="flex justify-between text-xs text-gray-400">
                            <span>Frais de livraison</span>
                            <span>2.500 TND</span>
                        </div>
                        <div class="flex justify-between text-base font-extrabold pt-2">
                            <span class="text-gray-950">Total</span>
                            <span class="text-brand-500">40.000 TND</span>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </main>
@endsection
