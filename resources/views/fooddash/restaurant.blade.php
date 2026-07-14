@extends('layouts.fooddash')

@section('title', 'Dar Jerba | Menu | FoodDash')

@section('content')
    <main class="flex-grow">
        <!-- Restaurant Header Cover -->
        <section class="relative h-64 sm:h-80 md:h-96 bg-gray-900">
            <img src="https://picsum.photos/1200/500?random=10" alt="Dar Jerba Cover Banner" class="w-full h-full object-cover opacity-70">
            <div class="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
            
            <div class="absolute bottom-0 inset-x-0">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div class="text-white space-y-3">
                        <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-brand-500 text-white uppercase tracking-wider">
                            Traditionnel Tunisien
                        </span>
                        <h1 class="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">Dar Jerba</h1>
                        <p class="text-sm sm:text-base text-gray-300 flex flex-wrap items-center gap-3">
                            <span class="flex items-center text-yellow-400 font-bold">⭐ 4.9 <span class="text-gray-400 font-normal ml-1">(120+ avis)</span></span>
                            <span class="text-gray-500">•</span>
                            <span>⏱ 20-30 min</span>
                            <span class="text-gray-500">•</span>
                            <span>🛵 Livraison: 2.500 TND</span>
                        </p>
                    </div>
                    <div class="bg-white/10 backdrop-blur-md border border-white/20 text-white px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold max-w-xs self-start md:self-auto">
                        <p class="text-gray-300">Horaires d'ouverture</p>
                        <p class="text-lg font-bold">11:30 - 23:00</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Menu Section -->
        <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div class="flex flex-col lg:flex-row gap-8">
                <!-- Menu Items List -->
                <div class="flex-grow">
                    <h2 class="text-2xl font-extrabold text-gray-900 mb-8 pb-2 border-b border-gray-100 flex items-center gap-2">
                        <span>🍽</span> Notre Menu
                    </h2>

                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <!-- Plat 1: Couscous Royal -->
                        <div class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                            <div class="relative h-48 bg-gray-100">
                                <img src="https://picsum.photos/400/300?random=11" alt="Couscous Royal" class="w-full h-full object-cover">
                            </div>
                            <div class="p-6 flex-grow flex flex-col justify-between">
                                <div>
                                    <div class="flex items-baseline justify-between mb-2">
                                        <h3 class="font-extrabold text-gray-950 text-lg">Couscous Royal</h3>
                                        <span class="font-black text-brand-500 text-sm whitespace-nowrap">18.500 TND</span>
                                    </div>
                                    <p class="text-xs text-gray-500 leading-relaxed mb-6">Couscous tunisien cuit à la vapeur, servi avec légumes frais du marché et du poulet tendre.</p>
                                </div>
                                <button onclick="addToCart('Couscous Royal', 18.500)" class="w-full flex items-center justify-center space-x-2 bg-brand-500 hover:bg-brand-600 text-white font-bold py-3 px-4 rounded-xl shadow-md shadow-brand-500/10 active:scale-95 transition-all duration-150">
                                    <span>+ Ajouter au panier</span>
                                </button>
                            </div>
                        </div>

                        <!-- Plat 2: Brick au Thon -->
                        <div class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                            <div class="relative h-48 bg-gray-100">
                                <img src="https://picsum.photos/400/300?random=12" alt="Brick au thon" class="w-full h-full object-cover">
                            </div>
                            <div class="p-6 flex-grow flex flex-col justify-between">
                                <div>
                                    <div class="flex items-baseline justify-between mb-2">
                                        <h3 class="font-extrabold text-gray-950 text-lg">Brick au Thon</h3>
                                        <span class="font-black text-brand-500 text-sm whitespace-nowrap">7.000 TND</span>
                                    </div>
                                    <p class="text-xs text-gray-500 leading-relaxed mb-6">Feuille de Malsouka croustillante garnie de thon, œuf coulant, persil, oignons et câpres.</p>
                                </div>
                                <button onclick="addToCart('Brick au Thon', 7.000)" class="w-full flex items-center justify-center space-x-2 bg-brand-500 hover:bg-brand-600 text-white font-bold py-3 px-4 rounded-xl shadow-md shadow-brand-500/10 active:scale-95 transition-all duration-150">
                                    <span>+ Ajouter au panier</span>
                                </button>
                            </div>
                        </div>

                        <!-- Plat 3: Kafteji -->
                        <div class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                            <div class="relative h-48 bg-gray-100">
                                <img src="https://picsum.photos/400/300?random=13" alt="Kafteji tunisien" class="w-full h-full object-cover">
                            </div>
                            <div class="p-6 flex-grow flex flex-col justify-between">
                                <div>
                                    <div class="flex items-baseline justify-between mb-2">
                                        <h3 class="font-extrabold text-gray-950 text-lg">Kafteji Tunisien</h3>
                                        <span class="font-black text-brand-500 text-sm whitespace-nowrap">12.000 TND</span>
                                    </div>
                                    <p class="text-xs text-gray-500 leading-relaxed mb-6">Mélange frit et haché de courges, piments, tomates, pommes de terre, le tout couronné d'un œuf frit.</p>
                                </div>
                                <button onclick="addToCart('Kafteji Tunisien', 12.000)" class="w-full flex items-center justify-center space-x-2 bg-brand-500 hover:bg-brand-600 text-white font-bold py-3 px-4 rounded-xl shadow-md shadow-brand-500/10 active:scale-95 transition-all duration-150">
                                    <span>+ Ajouter au panier</span>
                                </button>
                            </div>
                        </div>

                        <!-- Plat 4: Ojja Merguez -->
                        <div class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                            <div class="relative h-48 bg-gray-100">
                                <img src="https://picsum.photos/400/300?random=14" alt="Ojja aux Merguez" class="w-full h-full object-cover">
                            </div>
                            <div class="p-6 flex-grow flex flex-col justify-between">
                                <div>
                                    <div class="flex items-baseline justify-between mb-2">
                                        <h3 class="font-extrabold text-gray-950 text-lg">Ojja aux Merguez</h3>
                                        <span class="font-black text-brand-500 text-sm whitespace-nowrap">14.500 TND</span>
                                    </div>
                                    <p class="text-xs text-gray-500 leading-relaxed mb-6">Mijoté savoureux de tomates fraîches, poivrons doux, ail, épices tunisiennes, merguez et œufs pochés.</p>
                                </div>
                                <button onclick="addToCart('Ojja aux Merguez', 14.500)" class="w-full flex items-center justify-center space-x-2 bg-brand-500 hover:bg-brand-600 text-white font-bold py-3 px-4 rounded-xl shadow-md shadow-brand-500/10 active:scale-95 transition-all duration-150">
                                    <span>+ Ajouter au panier</span>
                                </button>
                            </div>
                        </div>

                        <!-- Plat 5: Salade Méchouia -->
                        <div class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                            <div class="relative h-48 bg-gray-100">
                                <img src="https://picsum.photos/400/300?random=15" alt="Salade Mechouia" class="w-full h-full object-cover">
                            </div>
                            <div class="p-6 flex-grow flex flex-col justify-between">
                                <div>
                                    <div class="flex items-baseline justify-between mb-2">
                                        <h3 class="font-extrabold text-gray-950 text-lg">Salade Méchouia</h3>
                                        <span class="font-black text-brand-500 text-sm whitespace-nowrap">9.000 TND</span>
                                    </div>
                                    <p class="text-xs text-gray-500 leading-relaxed mb-6">Poivrons et tomates grillés au feu de bois, hachés finement avec de l'ail, de l'huile d'olive, du thon et des œufs.</p>
                                </div>
                                <button onclick="addToCart('Salade Méchouia', 9.000)" class="w-full flex items-center justify-center space-x-2 bg-brand-500 hover:bg-brand-600 text-white font-bold py-3 px-4 rounded-xl shadow-md shadow-brand-500/10 active:scale-95 transition-all duration-150">
                                    <span>+ Ajouter au panier</span>
                                </button>
                            </div>
                        </div>

                        <!-- Plat 6: Lablebi -->
                        <div class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                            <div class="relative h-48 bg-gray-100">
                                <img src="https://picsum.photos/400/300?random=16" alt="Lablebi" class="w-full h-full object-cover">
                            </div>
                            <div class="p-6 flex-grow flex flex-col justify-between">
                                <div>
                                    <div class="flex items-baseline justify-between mb-2">
                                        <h3 class="font-extrabold text-gray-950 text-lg">Lablebi Tunisien</h3>
                                        <span class="font-black text-brand-500 text-sm whitespace-nowrap">8.500 TND</span>
                                    </div>
                                    <p class="text-xs text-gray-500 leading-relaxed mb-6">Plat traditionnel populaire à base de morceaux de pain rassis croustillants, de pois chiches chauds, de cumin, d'harissa et d'huile d'olive.</p>
                                </div>
                                <button onclick="addToCart('Lablebi Tunisien', 8.500)" class="w-full flex items-center justify-center space-x-2 bg-brand-500 hover:bg-brand-600 text-white font-bold py-3 px-4 rounded-xl shadow-md shadow-brand-500/10 active:scale-95 transition-all duration-150">
                                    <span>+ Ajouter au panier</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <!-- Mini Cart Sticky Bottom Bar -->
    <div id="sticky-cart-bar" class="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-[0_-8px_30px_rgb(0,0,0,0.06)] py-4 px-6 z-40 transform translate-y-0 transition-transform duration-300">
        <div class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div class="flex items-center space-x-4">
                <div class="p-3 bg-brand-100 text-brand-500 rounded-2xl">
                    <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                </div>
                <div>
                    <p class="text-sm font-bold text-gray-900"><span id="cart-item-count">3</span> articles sélectionnés</p>
                    <p class="text-xs text-gray-400">Total : <span id="cart-item-total" class="text-brand-500 font-extrabold text-sm">37.500</span> TND (hors livraison)</p>
                </div>
            </div>
            <div class="flex items-center gap-3 w-full sm:w-auto">
                <button onclick="clearCart()" class="text-xs text-gray-400 hover:text-red-500 px-3 py-2 transition-colors">Vider</button>
                <a href="{{ route('fooddash.panier') }}" class="flex-grow sm:flex-grow-0 text-center px-8 py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl shadow-lg shadow-brand-500/20 active:scale-95 transition-all duration-150 text-sm">
                    Voir mon panier
                </a>
            </div>
        </div>
    </div>
@endsection

@section('body_class', 'pb-24 sm:pb-28')

@section('scripts')
    <script>
        // Cart Logic (simulation)
        let cart = [
            { name: "Couscous Royal", price: 18.5, qty: 1 },
            { name: "Brick au Thon", price: 7.0, qty: 1 },
            { name: "Kafteji Tunisien", price: 12.0, qty: 1 }
        ];

        function updateCartUI() {
            const badge = document.getElementById('cart-badge');
            const totalCountEl = document.getElementById('cart-item-count');
            const totalPriceEl = document.getElementById('cart-item-total');
            const stickyBar = document.getElementById('sticky-cart-bar');

            const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
            const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

            if (badge) badge.textContent = totalQty;
            if (totalCountEl) totalCountEl.textContent = totalQty;
            if (totalPriceEl) totalPriceEl.textContent = totalPrice.toFixed(3);

            if (stickyBar) {
                if (totalQty === 0) {
                    stickyBar.style.transform = 'translateY(100%)';
                } else {
                    stickyBar.style.transform = 'translateY(0)';
                }
            }
        }

        function addToCart(name, price) {
            const existing = cart.find(item => item.name === name);
            if (existing) {
                existing.qty += 1;
            } else {
                cart.push({ name, price, qty: 1 });
            }
            updateCartUI();
            
            // Subtle pulse micro-animation to cart badge
            const badge = document.getElementById('cart-badge');
            if (badge) {
                badge.classList.remove('scale-100');
                badge.classList.add('scale-125', 'bg-emerald-500');
                setTimeout(() => {
                    badge.classList.remove('scale-125', 'bg-emerald-500');
                    badge.classList.add('scale-100');
                }, 300);
            }
        }

        function clearCart() {
            cart = [];
            updateCartUI();
        }

        // Initialize UI
        updateCartUI();
    </script>
@endsection
