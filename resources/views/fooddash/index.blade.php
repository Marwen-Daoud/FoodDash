@extends('layouts.fooddash')

@section('title', 'FoodDash | Commandez vos plats préférés en Tunisie')

@section('content')
    <main class="flex-grow hero-gradient">
        <!-- Hero Section -->
        <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 sm:py-24 flex flex-col md:flex-row items-center gap-12">
            <div class="flex-1 space-y-6 md:pr-4 text-center md:text-left">
                <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-brand-100 text-brand-700 uppercase tracking-wider animate-pulse">
                    🚀 Livraison super rapide en Tunisie
                </span>
                <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight">
                    Commandez vos <span class="text-brand-500">plats préférés</span> en un instant.
                </h1>
                <p class="text-lg text-gray-500 max-w-xl mx-auto md:mx-0">
                    Les meilleurs restaurants tunisiens livrés chez vous avec une rapidité inégalée. Couscous, pizzas, burgers et délices locaux.
                </p>

                <!-- Search Bar -->
                <form action="#restaurants" method="GET" class="max-w-xl mx-auto md:mx-0">
                    <div class="flex flex-col sm:flex-row items-center p-2 rounded-2xl bg-white shadow-xl shadow-gray-200/50 border border-gray-100 gap-2">
                        <div class="flex items-center w-full px-3 py-2 space-x-2">
                            <!-- Search Icon -->
                            <svg class="h-5 w-5 text-gray-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <input type="text" placeholder="Entrez votre plat ou restaurant préféré..." class="w-full bg-transparent focus:outline-none text-gray-700 placeholder-gray-400 text-sm" required>
                        </div>
                        <button type="submit" class="w-full sm:w-auto px-6 py-3.5 bg-brand-500 hover:bg-brand-600 text-white font-semibold text-sm rounded-xl shadow-lg shadow-brand-500/20 active:scale-95 transition-all duration-150">
                            Rechercher
                        </button>
                    </div>
                </form>

                <div class="flex items-center justify-center md:justify-start gap-6 text-sm text-gray-500 pt-2">
                    <div class="flex items-center gap-1.5">
                        <span class="text-brand-500">✔</span> Sans frais cachés
                    </div>
                    <div class="flex items-center gap-1.5">
                        <span class="text-brand-500">✔</span> Service client 24/7
                    </div>
                </div>
            </div>

            <!-- Hero Image / Visual -->
            <div class="flex-1 w-full max-w-md md:max-w-lg lg:max-w-xl">
                <div class="relative">
                    <!-- Decorator shape -->
                    <div class="absolute -top-6 -left-6 w-32 h-32 bg-brand-100 rounded-3xl -z-10 transform rotate-12"></div>
                    <div class="absolute -bottom-6 -right-6 w-32 h-32 bg-yellow-100 rounded-full -z-10 blur-xl"></div>
                    
                    <!-- Main Hero Image -->
                    <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80" alt="Delicious Food Basket" class="w-full h-auto rounded-3xl shadow-2xl object-cover transform hover:scale-[1.01] transition-transform duration-300">

                    <!-- Floating Badge -->
                    <div class="absolute -bottom-4 left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center space-x-3 border border-gray-50 hover:scale-105 transition-all duration-200">
                        <div class="p-2.5 bg-brand-100 rounded-xl text-brand-500">
                            🍕
                        </div>
                        <div>
                            <p class="text-xs text-gray-400">Plat le plus commandé</p>
                            <p class="font-bold text-gray-800 text-sm">Couscous Tunisien</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Categories Section -->
        <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-gray-100">
            <div class="text-center max-w-3xl mx-auto mb-12">
                <h2 class="text-3xl font-extrabold text-gray-900 tracking-tight">Explorez par catégories</h2>
                <p class="mt-3 text-gray-500 text-sm sm:text-base">De quoi avez-vous envie aujourd'hui ? Choisissez une catégorie pour filtrer les meilleures options.</p>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
                <!-- Pizza -->
                <a href="#restaurants" class="group flex flex-col items-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 hover:border-brand-500/20 transition-all duration-300">
                    <span class="text-4xl mb-3 group-hover:scale-110 transform transition-transform duration-300">🍕</span>
                    <span class="font-bold text-gray-800 group-hover:text-brand-500 transition-colors">Pizza</span>
                </a>
                <!-- Sushi -->
                <a href="#restaurants" class="group flex flex-col items-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 hover:border-brand-500/20 transition-all duration-300">
                    <span class="text-4xl mb-3 group-hover:scale-110 transform transition-transform duration-300">🍣</span>
                    <span class="font-bold text-gray-800 group-hover:text-brand-500 transition-colors">Sushi</span>
                </a>
                <!-- Burger -->
                <a href="#restaurants" class="group flex flex-col items-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 hover:border-brand-500/20 transition-all duration-300">
                    <span class="text-4xl mb-3 group-hover:scale-110 transform transition-transform duration-300">🍔</span>
                    <span class="font-bold text-gray-800 group-hover:text-brand-500 transition-colors">Burger</span>
                </a>
                <!-- Tacos -->
                <a href="#restaurants" class="group flex flex-col items-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 hover:border-brand-500/20 transition-all duration-300">
                    <span class="text-4xl mb-3 group-hover:scale-110 transform transition-transform duration-300">🌮</span>
                    <span class="font-bold text-gray-800 group-hover:text-brand-500 transition-colors">Tacos</span>
                </a>
                <!-- Salade -->
                <a href="#restaurants" class="group flex flex-col items-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 hover:border-brand-500/20 transition-all duration-300">
                    <span class="text-4xl mb-3 group-hover:scale-110 transform transition-transform duration-300">🥗</span>
                    <span class="font-bold text-gray-800 group-hover:text-brand-500 transition-colors">Salade</span>
                </a>
                <!-- Dessert -->
                <a href="#restaurants" class="group flex flex-col items-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 hover:border-brand-500/20 transition-all duration-300">
                    <span class="text-4xl mb-3 group-hover:scale-110 transform transition-transform duration-300">🍰</span>
                    <span class="font-bold text-gray-800 group-hover:text-brand-500 transition-colors">Dessert</span>
                </a>
            </div>
        </section>

        <!-- Restaurants Populaires -->
        <section id="restaurants" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-gray-100">
            <div class="flex flex-col sm:flex-row sm:items-baseline justify-between mb-12 gap-4">
                <div>
                    <h2 class="text-3xl font-extrabold text-gray-900 tracking-tight">Restaurants Populaires</h2>
                    <p class="mt-2 text-gray-500 text-sm">Les meilleures tables de votre région, notées par la communauté.</p>
                </div>
                <div class="flex items-center space-x-2 text-sm">
                    <span class="text-gray-400">Filtrer par :</span>
                    <select class="bg-white border border-gray-200 rounded-xl px-3 py-1.5 text-gray-700 font-semibold focus:outline-none focus:ring-2 focus:ring-brand-500/20">
                        <option>Pertinence</option>
                        <option>Note (Mieux notés)</option>
                        <option>Temps de livraison</option>
                    </select>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <!-- Restaurant 1: Dar Jerba -->
                <div class="group bg-white rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden">
                    <div class="relative overflow-hidden aspect-[4/3] bg-gray-100">
                        <img src="https://picsum.photos/400/300?random=1" alt="Dar Jerba Cover" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                        <span class="absolute top-4 left-4 bg-brand-500 text-white font-bold text-xs px-3 py-1 rounded-full shadow-lg">
                            Traditionnel
                        </span>
                    </div>
                    <div class="p-6 flex-grow flex flex-col justify-between">
                        <div>
                            <div class="flex items-center justify-between mb-2">
                                <h3 class="font-extrabold text-lg text-gray-900 tracking-tight hover:text-brand-500 transition-colors">
                                    <a href="{{ route('fooddash.restaurant') }}">Dar Jerba</a>
                                </h3>
                                <span class="flex items-center text-sm font-bold text-gray-800">
                                    ⭐ <span class="ml-1">4.9</span>
                                </span>
                            </div>
                            <p class="text-xs text-gray-400 mb-4">Couscous, Brik, Plats Traditionnels</p>
                        </div>
                        <div class="flex items-center justify-between pt-4 border-t border-gray-50 text-xs font-semibold text-gray-500">
                            <span class="flex items-center gap-1">
                                ⏱ 20-30 min
                            </span>
                            <span>
                                Livraison: 2.500 TND
                            </span>
                        </div>
                        <div class="mt-6">
                            <a href="{{ route('fooddash.restaurant') }}" class="block text-center w-full bg-brand-500 hover:bg-brand-600 text-white font-bold py-2.5 px-4 rounded-xl shadow-md shadow-brand-500/10 transition-colors duration-200">
                                Voir le menu
                            </a>
                        </div>
                    </div>
                </div>

                <!-- Restaurant 2: Pizza Medina -->
                <div class="group bg-white rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden">
                    <div class="relative overflow-hidden aspect-[4/3] bg-gray-100">
                        <img src="https://picsum.photos/400/300?random=2" alt="Pizza Medina Cover" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                        <span class="absolute top-4 left-4 bg-brand-500 text-white font-bold text-xs px-3 py-1 rounded-full shadow-lg">
                            Italien & Tunisien
                        </span>
                    </div>
                    <div class="p-6 flex-grow flex flex-col justify-between">
                        <div>
                            <div class="flex items-center justify-between mb-2">
                                <h3 class="font-extrabold text-lg text-gray-900 tracking-tight hover:text-brand-500 transition-colors">
                                    <a href="{{ route('fooddash.restaurant') }}">Pizza Medina</a>
                                </h3>
                                <span class="flex items-center text-sm font-bold text-gray-800">
                                    ⭐ <span class="ml-1">4.7</span>
                                </span>
                            </div>
                            <p class="text-xs text-gray-400 mb-4">Pizza au Thon, Merguez, Calzone</p>
                        </div>
                        <div class="flex items-center justify-between pt-4 border-t border-gray-50 text-xs font-semibold text-gray-500">
                            <span class="flex items-center gap-1">
                                ⏱ 15-25 min
                            </span>
                            <span>
                                Livraison: 2.500 TND
                            </span>
                        </div>
                        <div class="mt-6">
                            <a href="{{ route('fooddash.restaurant') }}" class="block text-center w-full bg-brand-500 hover:bg-brand-600 text-white font-bold py-2.5 px-4 rounded-xl shadow-md shadow-brand-500/10 transition-colors duration-200">
                                Voir le menu
                            </a>
                        </div>
                    </div>
                </div>

                <!-- Restaurant 3: Sushi Carthage -->
                <div class="group bg-white rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden">
                    <div class="relative overflow-hidden aspect-[4/3] bg-gray-100">
                        <img src="https://picsum.photos/400/300?random=3" alt="Sushi Carthage Cover" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                        <span class="absolute top-4 left-4 bg-brand-500 text-white font-bold text-xs px-3 py-1 rounded-full shadow-lg">
                            Asiatique
                        </span>
                    </div>
                    <div class="p-6 flex-grow flex flex-col justify-between">
                        <div>
                            <div class="flex items-center justify-between mb-2">
                                <h3 class="font-extrabold text-lg text-gray-900 tracking-tight hover:text-brand-500 transition-colors">
                                    <a href="{{ route('fooddash.restaurant') }}">Sushi Carthage</a>
                                </h3>
                                <span class="flex items-center text-sm font-bold text-gray-800">
                                    ⭐ <span class="ml-1">4.8</span>
                                </span>
                            </div>
                            <p class="text-xs text-gray-400 mb-4">Rolls, Maki, Noodles, Sushis Premium</p>
                        </div>
                        <div class="flex items-center justify-between pt-4 border-t border-gray-50 text-xs font-semibold text-gray-500">
                            <span class="flex items-center gap-1">
                                ⏱ 30-40 min
                            </span>
                            <span>
                                Livraison: 2.500 TND
                            </span>
                        </div>
                        <div class="mt-6">
                            <a href="{{ route('fooddash.restaurant') }}" class="block text-center w-full bg-brand-500 hover:bg-brand-600 text-white font-bold py-2.5 px-4 rounded-xl shadow-md shadow-brand-500/10 transition-colors duration-200">
                                Voir le menu
                            </a>
                        </div>
                    </div>
                </div>

                <!-- Restaurant 4: Burger Bardo -->
                <div class="group bg-white rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden">
                    <div class="relative overflow-hidden aspect-[4/3] bg-gray-100">
                        <img src="https://picsum.photos/400/300?random=4" alt="Burger Bardo Cover" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                        <span class="absolute top-4 left-4 bg-brand-500 text-white font-bold text-xs px-3 py-1 rounded-full shadow-lg">
                            Fast-Food
                        </span>
                    </div>
                    <div class="p-6 flex-grow flex flex-col justify-between">
                        <div>
                            <div class="flex items-center justify-between mb-2">
                                <h3 class="font-extrabold text-lg text-gray-900 tracking-tight hover:text-brand-500 transition-colors">
                                    <a href="{{ route('fooddash.restaurant') }}">Burger Bardo</a>
                                </h3>
                                <span class="flex items-center text-sm font-bold text-gray-800">
                                    ⭐ <span class="ml-1">4.6</span>
                                </span>
                            </div>
                            <p class="text-xs text-gray-400 mb-4">Burgers Gourmets, Double Smash, Frites</p>
                        </div>
                        <div class="flex items-center justify-between pt-4 border-t border-gray-50 text-xs font-semibold text-gray-500">
                            <span class="flex items-center gap-1">
                                ⏱ 10-20 min
                            </span>
                            <span>
                                Livraison: 2.500 TND
                            </span>
                        </div>
                        <div class="mt-6">
                            <a href="{{ route('fooddash.restaurant') }}" class="block text-center w-full bg-brand-500 hover:bg-brand-600 text-white font-bold py-2.5 px-4 rounded-xl shadow-md shadow-brand-500/10 transition-colors duration-200">
                                Voir le menu
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </main>
@endsection
