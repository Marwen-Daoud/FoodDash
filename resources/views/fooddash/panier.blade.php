@extends('layouts.fooddash')

@section('title', 'Mon Panier | FoodDash')

@section('content')
    <main class="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16">
        <h1 class="text-3xl font-extrabold text-gray-900 tracking-tight mb-8">Mon Panier</h1>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            <!-- Left: List of items -->
            <div class="lg:col-span-2 space-y-6">
                <!-- Basket card -->
                <div class="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden p-6" id="cart-container">
                    
                    <!-- Table-like rows -->
                    <div class="space-y-6 divide-y divide-gray-100" id="cart-items-list">
                        <!-- Item 1: Couscous Royal -->
                        <div class="flex items-center gap-4 py-4 first:pt-0" id="item-0">
                            <img src="https://picsum.photos/100/100?random=11" alt="Couscous Royal" class="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-2xl bg-gray-50 flex-shrink-0">
                            <div class="flex-grow min-w-0">
                                <h3 class="font-bold text-gray-900 text-sm sm:text-base truncate">Couscous Royal</h3>
                                <p class="text-xs text-gray-400 mt-1">Plat principal</p>
                                <span class="inline-block sm:hidden text-brand-500 font-extrabold text-xs mt-1">18.500 TND</span>
                            </div>
                            <div class="flex items-center gap-2 sm:gap-3">
                                <button onclick="changeQty(0, -1)" class="w-8 h-8 rounded-full border border-gray-200 hover:border-brand-500 text-gray-600 hover:text-brand-500 flex items-center justify-center font-bold text-sm bg-white hover:bg-brand-50 active:scale-90 transition-all">-</button>
                                <span class="font-bold text-sm text-gray-800 w-6 text-center" id="qty-0">1</span>
                                <button onclick="changeQty(0, 1)" class="w-8 h-8 rounded-full border border-gray-200 hover:border-brand-500 text-gray-600 hover:text-brand-500 flex items-center justify-center font-bold text-sm bg-white hover:bg-brand-50 active:scale-90 transition-all">+</button>
                            </div>
                            <div class="hidden sm:block text-right w-24 flex-shrink-0">
                                <span class="font-black text-gray-900 text-sm" id="subtotal-0">18.500 TND</span>
                            </div>
                            <button onclick="deleteItem(0)" class="text-gray-300 hover:text-red-500 p-1.5 rounded-lg hover:bg-red-50 transition-colors">
                                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>
                        </div>

                        <!-- Item 2: Brick au thon -->
                        <div class="flex items-center gap-4 py-4" id="item-1">
                            <img src="https://picsum.photos/100/100?random=12" alt="Brick au Thon" class="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-2xl bg-gray-50 flex-shrink-0">
                            <div class="flex-grow min-w-0">
                                <h3 class="font-bold text-gray-900 text-sm sm:text-base truncate">Brick au Thon</h3>
                                <p class="text-xs text-gray-400 mt-1">Entrée</p>
                                <span class="inline-block sm:hidden text-brand-500 font-extrabold text-xs mt-1">7.000 TND</span>
                            </div>
                            <div class="flex items-center gap-2 sm:gap-3">
                                <button onclick="changeQty(1, -1)" class="w-8 h-8 rounded-full border border-gray-200 hover:border-brand-500 text-gray-600 hover:text-brand-500 flex items-center justify-center font-bold text-sm bg-white hover:bg-brand-50 active:scale-90 transition-all">-</button>
                                <span class="font-bold text-sm text-gray-800 w-6 text-center" id="qty-1">1</span>
                                <button onclick="changeQty(1, 1)" class="w-8 h-8 rounded-full border border-gray-200 hover:border-brand-500 text-gray-600 hover:text-brand-500 flex items-center justify-center font-bold text-sm bg-white hover:bg-brand-50 active:scale-90 transition-all">+</button>
                            </div>
                            <div class="hidden sm:block text-right w-24 flex-shrink-0">
                                <span class="font-black text-gray-900 text-sm" id="subtotal-1">7.000 TND</span>
                            </div>
                            <button onclick="deleteItem(1)" class="text-gray-300 hover:text-red-500 p-1.5 rounded-lg hover:bg-red-50 transition-colors">
                                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>
                        </div>

                        <!-- Item 3: Kafteji Tunisien -->
                        <div class="flex items-center gap-4 py-4" id="item-2">
                            <img src="https://picsum.photos/100/100?random=13" alt="Kafteji Tunisien" class="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-2xl bg-gray-50 flex-shrink-0">
                            <div class="flex-grow min-w-0">
                                <h3 class="font-bold text-gray-900 text-sm sm:text-base truncate">Kafteji Tunisien</h3>
                                <p class="text-xs text-gray-400 mt-1">Plat principal</p>
                                <span class="inline-block sm:hidden text-brand-500 font-extrabold text-xs mt-1">12.000 TND</span>
                            </div>
                            <div class="flex items-center gap-2 sm:gap-3">
                                <button onclick="changeQty(2, -1)" class="w-8 h-8 rounded-full border border-gray-200 hover:border-brand-500 text-gray-600 hover:text-brand-500 flex items-center justify-center font-bold text-sm bg-white hover:bg-brand-50 active:scale-90 transition-all">-</button>
                                <span class="font-bold text-sm text-gray-800 w-6 text-center" id="qty-2">1</span>
                                <button onclick="changeQty(2, 1)" class="w-8 h-8 rounded-full border border-gray-200 hover:border-brand-500 text-gray-600 hover:text-brand-500 flex items-center justify-center font-bold text-sm bg-white hover:bg-brand-50 active:scale-90 transition-all">+</button>
                            </div>
                            <div class="hidden sm:block text-right w-24 flex-shrink-0">
                                <span class="font-black text-gray-900 text-sm" id="subtotal-2">12.000 TND</span>
                            </div>
                            <button onclick="deleteItem(2)" class="text-gray-300 hover:text-red-500 p-1.5 rounded-lg hover:bg-red-50 transition-colors">
                                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    <!-- Empty cart state (hidden initially) -->
                    <div id="empty-state" class="hidden flex flex-col items-center justify-center py-12 text-center">
                        <span class="text-6xl mb-4">🛒</span>
                        <h2 class="font-extrabold text-xl text-gray-900">Votre panier est vide</h2>
                        <p class="text-sm text-gray-400 mt-2 max-w-xs">Parcourez nos restaurants et ajoutez des plats délicieux pour commencer votre commande.</p>
                        <a href="{{ route('fooddash.index') }}#restaurants" class="mt-6 inline-flex px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl shadow-md transition-colors text-sm">
                            Continuer mes achats
                        </a>
                    </div>
                </div>

                <!-- Back to Shopping Link -->
                <div class="flex justify-between items-center px-4">
                    <a href="{{ route('fooddash.index') }}#restaurants" class="text-sm font-semibold text-brand-500 hover:text-brand-600 flex items-center gap-1 transition-colors">
                        &larr; Continuer mes achats
                    </a>
                </div>
            </div>

            <!-- Right: Order Summary & Address -->
            <div class="space-y-6">
                <!-- Summary Card -->
                <div class="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-6">
                    <h2 class="font-extrabold text-lg text-gray-900 pb-3 border-b border-gray-100">Récapitulatif</h2>
                    
                    <div class="space-y-3 text-sm font-medium">
                        <div class="flex justify-between text-gray-500">
                            <span>Sous-total</span>
                            <span class="text-gray-800" id="total-sub">37.500 TND</span>
                        </div>
                        <div class="flex justify-between text-gray-500">
                            <span>Frais de livraison</span>
                            <span class="text-gray-800">2.500 TND</span>
                        </div>
                        <hr class="border-gray-100 my-2">
                        <div class="flex justify-between text-base font-extrabold">
                            <span class="text-gray-900">Total</span>
                            <span class="text-brand-500" id="total-all">40.000 TND</span>
                        </div>
                    </div>

                    <!-- Shipping Address Input -->
                    <div class="space-y-2 pt-2">
                        <label for="address" class="block text-xs font-bold text-gray-700 uppercase tracking-wider">Adresse de livraison</label>
                        <div class="relative rounded-xl border border-gray-200 bg-white focus-within:border-brand-500/50 transition-all p-3">
                            <input type="text" id="address" value="Rue du Lac Biwa, Les Berges du Lac 1, Tunis" class="w-full bg-transparent focus:outline-none text-gray-700 text-sm" placeholder="Saisissez votre adresse complète...">
                        </div>
                    </div>

                    <!-- Confirm button -->
                    <div class="pt-4">
                        <a href="{{ route('fooddash.suivi') }}" id="confirm-order-btn" class="block text-center w-full bg-brand-500 hover:bg-brand-600 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-brand-500/20 active:scale-95 transition-all duration-150 text-sm">
                            Confirmer la commande
                        </a>
                    </div>
                </div>

                <!-- Promo code widget (aesthetics bonus) -->
                <div class="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
                    <label class="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Code Promo</label>
                    <div class="flex gap-2">
                        <input type="text" placeholder="Entrez un code..." class="flex-grow border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-brand-500/50">
                        <button class="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold px-4 py-2 rounded-xl text-xs transition-colors">Appliquer</button>
                    </div>
                </div>
            </div>

        </div>
    </main>
@endsection

@section('scripts')
    <script>
        // Cart State
        let cart = [
            { id: 0, name: "Couscous Royal", price: 18.5, qty: 1 },
            { id: 1, name: "Brick au Thon", price: 7.0, qty: 1 },
            { id: 2, name: "Kafteji Tunisien", price: 12.0, qty: 1 }
        ];

        const deliveryFee = 2.500;

        function updateSummary() {
            const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
            const total = subtotal > 0 ? (subtotal + deliveryFee) : 0;

            // Update badge in navbar
            const badge = document.getElementById('cart-badge');
            if (badge) badge.textContent = totalQty;
            
            // Update summary card
            document.getElementById('total-sub').textContent = subtotal.toFixed(3) + " TND";
            document.getElementById('total-all').textContent = total.toFixed(3) + " TND";

            // If empty, show empty state
            const cartList = document.getElementById('cart-items-list');
            const emptyState = document.getElementById('empty-state');
            const confirmBtn = document.getElementById('confirm-order-btn');

            if (cart.length === 0) {
                if (cartList) cartList.classList.add('hidden');
                if (emptyState) emptyState.classList.remove('hidden');
                if (confirmBtn) confirmBtn.classList.add('opacity-50', 'pointer-events-none');
            } else {
                if (cartList) cartList.classList.remove('hidden');
                if (emptyState) emptyState.classList.add('hidden');
                if (confirmBtn) confirmBtn.classList.remove('opacity-50', 'pointer-events-none');
            }
        }

        function changeQty(id, delta) {
            const item = cart.find(item => item.id === id);
            if (!item) return;

            item.qty += delta;
            if (item.qty < 1) {
                item.qty = 1; // don't go below 1, let user use trash icon
            }

            // Update HTML for row
            document.getElementById('qty-' + id).textContent = item.qty;
            document.getElementById('subtotal-' + id).textContent = (item.price * item.qty).toFixed(3) + " TND";

            updateSummary();
        }

        function deleteItem(id) {
            cart = cart.filter(item => item.id !== id);
            
            const element = document.getElementById('item-' + id);
            if (element) {
                element.remove();
            }

            updateSummary();
        }
    </script>
@endsection
