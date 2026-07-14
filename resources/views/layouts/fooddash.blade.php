<!DOCTYPE html>
<html lang="fr" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'FoodDash | Commandez vos plats préférés en Tunisie')</title>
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
        .hero-gradient {
            background: radial-gradient(circle at top right, rgba(249, 115, 22, 0.08), transparent 50%),
                        radial-gradient(circle at bottom left, rgba(249, 115, 22, 0.03), transparent 50%);
        }
    </style>
    @yield('styles')
</head>
<body class="min-h-screen flex flex-col justify-between selection:bg-brand-100 selection:text-brand-700 @yield('body_class')">

    <!-- Navbar -->
    <header class="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 transition-all duration-300">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-16 sm:h-20">
                <!-- Logo -->
                <div class="flex-shrink-0 flex items-center">
                    <a href="{{ route('fooddash.index') }}" class="flex items-center space-x-2">
                        <span class="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900">
                            Food<span class="text-brand-500">Dash</span>
                        </span>
                        <div class="h-2.5 w-2.5 rounded-full bg-brand-500 {{ Route::is('fooddash.index') ? 'animate-ping' : '' }}"></div>
                    </a>
                </div>

                <!-- Navigation Links -->
                <nav class="hidden md:flex space-x-8 text-sm font-semibold">
                    <a href="{{ route('fooddash.index') }}" class="{{ Route::is('fooddash.index') ? 'text-brand-500' : 'text-gray-600 hover:text-brand-500' }} transition-colors duration-200">Accueil</a>
                    <a href="{{ route('fooddash.index') }}#restaurants" class="text-gray-600 hover:text-brand-500 transition-colors duration-200">Restaurants</a>
                    <a href="{{ route('fooddash.auth') }}" class="{{ Route::is('fooddash.auth') ? 'text-brand-500' : 'text-gray-600 hover:text-brand-500' }} transition-colors duration-200">Mon compte</a>
                    <a href="{{ route('fooddash.dashboard-restaurant') }}" class="text-gray-500 hover:text-brand-500 text-xs flex items-center gap-1 transition-colors duration-200">
                        <span>Resto Dashboard</span>
                    </a>
                    <a href="{{ route('fooddash.dashboard-livreur') }}" class="text-gray-500 hover:text-brand-500 text-xs flex items-center gap-1 transition-colors duration-200">
                        <span>Livreur Dashboard</span>
                    </a>
                </nav>

                <!-- Actions -->
                <div class="flex items-center space-x-4">
                    <a href="{{ route('fooddash.panier') }}" class="relative p-2.5 {{ Route::is('fooddash.panier') ? 'text-brand-500' : 'text-gray-600 hover:text-brand-500' }} transition-all duration-200 hover:scale-105" id="cart-btn">
                        <!-- Icon Shopping Cart -->
                        <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                        <span class="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/3 -translate-y-1/3 bg-brand-500 rounded-full shadow-sm" id="cart-badge">
                            {{ Route::is('fooddash.suivi') ? 0 : 3 }}
                        </span>
                    </a>
                    <a href="{{ route('fooddash.auth') }}" class="hidden sm:inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-xl text-white bg-brand-500 hover:bg-brand-600 hover:scale-[1.02] shadow-md shadow-brand-500/20 active:scale-95 transition-all duration-150">
                        Connexion
                    </a>
                    <!-- Mobile menu button -->
                    <button id="mobile-menu-toggle" type="button" class="md:hidden p-2 text-gray-500 hover:text-brand-500 focus:outline-none">
                        <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>

        <!-- Mobile Menu (hidden by default) -->
        <div id="mobile-menu" class="hidden md:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-2">
            <a href="{{ route('fooddash.index') }}" class="block px-3 py-2 rounded-lg text-base font-medium {{ Route::is('fooddash.index') ? 'text-brand-500 bg-brand-50/50' : 'text-gray-700 hover:text-brand-500' }}">Accueil</a>
            <a href="{{ route('fooddash.index') }}#restaurants" class="block px-3 py-2 rounded-lg text-base font-medium text-gray-700 hover:text-brand-500">Restaurants</a>
            <a href="{{ route('fooddash.auth') }}" class="block px-3 py-2 rounded-lg text-base font-medium {{ Route::is('fooddash.auth') ? 'text-brand-500 bg-brand-50/50' : 'text-gray-700 hover:text-brand-500' }}">Mon compte</a>
            <hr class="border-gray-100 my-2">
            <a href="{{ route('fooddash.dashboard-restaurant') }}" class="block px-3 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-brand-500 hover:bg-gray-50">Dashboard Gérant</a>
            <a href="{{ route('fooddash.dashboard-livreur') }}" class="block px-3 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-brand-500 hover:bg-gray-50">Dashboard Livreur</a>
            <a href="{{ route('fooddash.auth') }}" class="block w-full text-center px-4 py-2.5 text-base font-medium rounded-xl text-white bg-brand-500 hover:bg-brand-600 shadow-md">
                Connexion
            </a>
        </div>
    </header>

    @yield('content')

    <!-- Footer -->
    <footer class="bg-gray-900 text-gray-400 border-t border-gray-800 py-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex flex-col md:flex-row justify-between items-center gap-8">
                <!-- Brand and Info -->
                <div class="text-center md:text-left space-y-3">
                    <span class="text-2xl font-extrabold tracking-tight text-white">
                        Food<span class="text-brand-500">Dash</span>
                    </span>
                    <p class="text-xs text-gray-500 max-w-sm">
                        La plateforme de livraison de repas tunisienne rapide et fiable. Les meilleurs plats de Tunis directement chez vous.
                    </p>
                </div>

                <!-- Fast Links -->
                <div class="flex flex-wrap justify-center gap-6 text-sm font-medium">
                    <a href="{{ route('fooddash.index') }}" class="hover:text-brand-500 transition-colors">Accueil</a>
                    <a href="{{ route('fooddash.index') }}#restaurants" class="hover:text-brand-500 transition-colors">Restaurants</a>
                    <a href="{{ route('fooddash.auth') }}" class="hover:text-brand-500 transition-colors">Créer un compte</a>
                    <a href="{{ route('fooddash.dashboard-restaurant') }}" class="hover:text-brand-500 transition-colors">Gérant Resto</a>
                    <a href="{{ route('fooddash.dashboard-livreur') }}" class="hover:text-brand-500 transition-colors">Livreurs</a>
                </div>

                <!-- Copyright -->
                <div class="text-xs text-gray-600 text-center md:text-right">
                    <p>&copy; 2026 FoodDash. Tous droits réservés.</p>
                    <p class="mt-1">Fait avec 🧡 pour la Tunisie.</p>
                </div>
            </div>
        </div>
    </footer>

    <!-- Interactive script (mobile menu toggle) -->
    <script>
        const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
        const mobileMenu = document.getElementById('mobile-menu');

        if (mobileMenuToggle && mobileMenu) {
            mobileMenuToggle.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
            });
        }
    </script>
    @yield('scripts')
</body>
</html>
