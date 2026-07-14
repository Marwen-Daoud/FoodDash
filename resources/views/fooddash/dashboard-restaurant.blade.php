<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard Gérant | Dar Jerba | FoodDash</title>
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

    <!-- Sidebar navigation -->
    <aside class="w-full md:w-64 bg-gray-900 text-gray-400 flex flex-col justify-between p-6 md:sticky md:top-0 md:h-screen flex-shrink-0">
        <div class="space-y-8">
            <!-- Brand Logo -->
            <div class="flex items-center justify-between">
                <a href="{{ route('fooddash.index') }}" class="flex items-center space-x-2">
                    <span class="text-2xl font-black tracking-tight text-white">
                        Food<span class="text-brand-500">Dash</span>
                    </span>
                </a>
                <span class="text-[10px] bg-brand-500/10 text-brand-400 font-extrabold uppercase px-2 py-0.5 rounded border border-brand-500/20">Gérant</span>
            </div>

            <!-- Navigation Links -->
            <nav class="space-y-1 text-sm font-semibold">
                <a href="#" class="flex items-center space-x-3 px-4 py-3 bg-brand-500 text-white rounded-xl transition-all shadow-md shadow-brand-500/10">
                    <span>📊</span>
                    <span>Tableau de bord</span>
                </a>
                <a href="#orders-section" class="flex items-center space-x-3 px-4 py-3 hover:bg-gray-800 hover:text-white rounded-xl transition-all">
                    <span>📦</span>
                    <span>Commandes</span>
                </a>
                <a href="#menu-section" class="flex items-center space-x-3 px-4 py-3 hover:bg-gray-800 hover:text-white rounded-xl transition-all">
                    <span>🍔</span>
                    <span>Mon Menu</span>
                </a>
                <a href="#" class="flex items-center space-x-3 px-4 py-3 hover:bg-gray-800 hover:text-white rounded-xl transition-all">
                    <span>⚙</span>
                    <span>Paramètres</span>
                </a>
            </nav>
        </div>

        <div class="space-y-4 pt-6 border-t border-gray-800 mt-6 md:mt-0">
            <!-- Restaurant Quick Stats -->
            <div class="bg-gray-800/50 p-4 rounded-2xl border border-gray-800 space-y-1.5 text-xs">
                <p class="text-gray-500 font-medium">Gains du jour</p>
                <p class="text-white font-extrabold text-lg">342.500 TND</p>
            </div>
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
        <header class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-gray-100">
            <div>
                <h1 class="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">Dar Jerba</h1>
                <p class="text-sm text-gray-400 mt-0.5">Bienvenue sur votre portail d'administration</p>
            </div>
            
            <!-- Open/Close Switch -->
            <div class="flex items-center space-x-3 bg-white p-3 rounded-2xl border border-gray-155 shadow-sm">
                <span class="text-xs font-bold text-gray-500 uppercase tracking-wider">Statut :</span>
                <span id="status-label" class="text-xs font-bold text-emerald-500 uppercase tracking-widest px-2 py-0.5 rounded-md bg-emerald-50">Ouvert</span>
                <label class="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" id="restaurant-status-toggle" checked class="sr-only peer" onchange="toggleRestoStatus()">
                    <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-500"></div>
                </label>
            </div>
        </header>

        <!-- Commandes en cours Section -->
        <section id="orders-section" class="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div class="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
                <h2 class="font-extrabold text-lg text-gray-900">Commandes en cours</h2>
                <span class="bg-brand-100 text-brand-600 font-bold text-xs px-2.5 py-1 rounded-full">3 actives</span>
            </div>

            <!-- Orders Table -->
            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="bg-gray-50/55 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">
                            <th class="px-6 py-4">ID</th>
                            <th class="px-6 py-4">Client</th>
                            <th class="px-6 py-4">Plats commandés</th>
                            <th class="px-6 py-4">Total</th>
                            <th class="px-6 py-4">Statut</th>
                            <th class="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100 text-sm font-semibold text-gray-700" id="orders-table-body">
                        <!-- Order 1 -->
                        <tr class="hover:bg-gray-50/30 transition-colors" id="order-row-1042">
                            <td class="px-6 py-4 text-brand-500 font-bold">#1042</td>
                            <td class="px-6 py-4">Mohamed A.</td>
                            <td class="px-6 py-4 text-xs text-gray-500">1x Couscous Royal, 1x Brick au Thon, 1x Kafteji</td>
                            <td class="px-6 py-4 font-black">40.000 TND</td>
                            <td class="px-6 py-4">
                                <span id="status-badge-1042" class="inline-flex px-2.5 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-800">
                                    En attente
                                </span>
                            </td>
                            <td class="px-6 py-4 text-right space-x-1.5">
                                <button onclick="updateOrderStatus(1042, 'accept')" id="btn-accept-1042" class="px-3 py-1.5 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs rounded-lg shadow-sm transition-colors">Accepter</button>
                                <button onclick="updateOrderStatus(1042, 'ready')" id="btn-ready-1042" class="hidden px-3 py-1.5 bg-purple-500 hover:bg-purple-600 text-white font-bold text-xs rounded-lg shadow-sm transition-colors">Prêt</button>
                            </td>
                        </tr>

                        <!-- Order 2 -->
                        <tr class="hover:bg-gray-50/30 transition-colors" id="order-row-1041">
                            <td class="px-6 py-4 text-brand-500 font-bold">#1041</td>
                            <td class="px-6 py-4">Sarah K.</td>
                            <td class="px-6 py-4 text-xs text-gray-500">2x Ojja aux Merguez, 1x Salade Méchouia</td>
                            <td class="px-6 py-4 font-black">38.000 TND</td>
                            <td class="px-6 py-4">
                                <span id="status-badge-1041" class="inline-flex px-2.5 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-800">
                                    En préparation
                                </span>
                            </td>
                            <td class="px-6 py-4 text-right space-x-1.5">
                                <button onclick="updateOrderStatus(1041, 'ready')" id="btn-ready-1041" class="px-3 py-1.5 bg-purple-500 hover:bg-purple-600 text-white font-bold text-xs rounded-lg shadow-sm transition-colors">Prêt</button>
                            </td>
                        </tr>

                        <!-- Order 3 -->
                        <tr class="hover:bg-gray-50/30 transition-colors" id="order-row-1040">
                            <td class="px-6 py-4 text-brand-500 font-bold">#1040</td>
                            <td class="px-6 py-4">Youssef B.</td>
                            <td class="px-6 py-4 text-xs text-gray-500">1x Lablebi Tunisien, 2x Bricks au Thon</td>
                            <td class="px-6 py-4 font-black">22.500 TND</td>
                            <td class="px-6 py-4">
                                <span id="status-badge-1040" class="inline-flex px-2.5 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800">
                                    En livraison
                                </span>
                            </td>
                            <td class="px-6 py-4 text-right text-xs text-gray-400">
                                Livreur: Ahmed B.
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>

        <!-- Mon Menu Section -->
        <section id="menu-section" class="space-y-6">
            <div class="flex items-center justify-between">
                <div>
                    <h2 class="text-xl font-extrabold text-gray-900 tracking-tight">Mon Menu</h2>
                    <p class="text-xs text-gray-400 mt-0.5">Gérez la carte de votre restaurant</p>
                </div>
                <button onclick="toggleModal(true)" class="inline-flex items-center px-4 py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm rounded-xl shadow-md shadow-brand-500/10 active:scale-95 transition-all">
                    ➕ Ajouter un plat
                </button>
            </div>

            <!-- Menu Grid -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="menu-items-grid">
                <!-- Item 1 -->
                <div class="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col justify-between" id="menu-item-0">
                    <div class="h-40 bg-gray-100 relative">
                        <img src="https://picsum.photos/400/300?random=11" alt="Couscous Royal" class="w-full h-full object-cover">
                    </div>
                    <div class="p-5 flex-grow flex flex-col justify-between">
                        <div>
                            <div class="flex items-baseline justify-between mb-1.5">
                                <h3 class="font-extrabold text-gray-900 text-base">Couscous Royal</h3>
                                <span class="font-black text-brand-500 text-sm">18.500 TND</span>
                            </div>
                            <p class="text-xs text-gray-400 leading-relaxed mb-4">Couscous tunisien cuit à la vapeur, avec légumes et poulet.</p>
                        </div>
                        <div class="flex gap-2 pt-3 border-t border-gray-50">
                            <button onclick="editMenuItem('Couscous Royal')" class="flex-1 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-lg text-xs transition-colors">Modifier</button>
                            <button onclick="deleteMenuItem(0)" class="px-3 py-2 bg-red-50 hover:bg-red-100 text-red-600 font-bold rounded-lg text-xs transition-colors">Supprimer</button>
                        </div>
                    </div>
                </div>

                <!-- Item 2 -->
                <div class="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col justify-between" id="menu-item-1">
                    <div class="h-40 bg-gray-100 relative">
                        <img src="https://picsum.photos/400/300?random=12" alt="Brick au Thon" class="w-full h-full object-cover">
                    </div>
                    <div class="p-5 flex-grow flex flex-col justify-between">
                        <div>
                            <div class="flex items-baseline justify-between mb-1.5">
                                <h3 class="font-extrabold text-gray-900 text-base">Brick au Thon</h3>
                                <span class="font-black text-brand-500 text-sm">7.000 TND</span>
                            </div>
                            <p class="text-xs text-gray-400 leading-relaxed mb-4">Feuille de Malsouka garnie de thon, persil et œuf coulant.</p>
                        </div>
                        <div class="flex gap-2 pt-3 border-t border-gray-50">
                            <button onclick="editMenuItem('Brick au Thon')" class="flex-1 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-lg text-xs transition-colors">Modifier</button>
                            <button onclick="deleteMenuItem(1)" class="px-3 py-2 bg-red-50 hover:bg-red-100 text-red-600 font-bold rounded-lg text-xs transition-colors">Supprimer</button>
                        </div>
                    </div>
                </div>

                <!-- Item 3 -->
                <div class="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col justify-between" id="menu-item-2">
                    <div class="h-40 bg-gray-100 relative">
                        <img src="https://picsum.photos/400/300?random=13" alt="Kafteji" class="w-full h-full object-cover">
                    </div>
                    <div class="p-5 flex-grow flex flex-col justify-between">
                        <div>
                            <div class="flex items-baseline justify-between mb-1.5">
                                <h3 class="font-extrabold text-gray-900 text-base">Kafteji Tunisien</h3>
                                <span class="font-black text-brand-500 text-sm">12.000 TND</span>
                            </div>
                            <p class="text-xs text-gray-400 leading-relaxed mb-4">Mélange frit et haché de courges, poivrons et œuf frit.</p>
                        </div>
                        <div class="flex gap-2 pt-3 border-t border-gray-50">
                            <button onclick="editMenuItem('Kafteji Tunisien')" class="flex-1 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-lg text-xs transition-colors">Modifier</button>
                            <button onclick="deleteMenuItem(2)" class="px-3 py-2 bg-red-50 hover:bg-red-100 text-red-600 font-bold rounded-lg text-xs transition-colors">Supprimer</button>
                        </div>
                    </div>
                </div>

                <!-- Item 4 -->
                <div class="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col justify-between" id="menu-item-3">
                    <div class="h-40 bg-gray-100 relative">
                        <img src="https://picsum.photos/400/300?random=14" alt="Ojja Merguez" class="w-full h-full object-cover">
                    </div>
                    <div class="p-5 flex-grow flex flex-col justify-between">
                        <div>
                            <div class="flex items-baseline justify-between mb-1.5">
                                <h3 class="font-extrabold text-gray-900 text-base">Ojja aux Merguez</h3>
                                <span class="font-black text-brand-500 text-sm">14.500 TND</span>
                            </div>
                            <p class="text-xs text-gray-400 leading-relaxed mb-4">Sauce tomate épicée, merguez locales, poivrons et œufs.</p>
                        </div>
                        <div class="flex gap-2 pt-3 border-t border-gray-50">
                            <button onclick="editMenuItem('Ojja aux Merguez')" class="flex-1 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-lg text-xs transition-colors">Modifier</button>
                            <button onclick="deleteMenuItem(3)" class="px-3 py-2 bg-red-50 hover:bg-red-100 text-red-600 font-bold rounded-lg text-xs transition-colors">Supprimer</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>

    </main>

    <!-- Modal: Ajouter un plat -->
    <div id="add-plate-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center p-4">
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" onclick="toggleModal(false)"></div>
        <!-- Modal Content -->
        <div class="relative bg-white rounded-3xl shadow-xl w-full max-w-md border border-gray-100 p-6 sm:p-8 space-y-6">
            <div class="flex items-center justify-between pb-3 border-b border-gray-100">
                <h3 class="font-extrabold text-lg text-gray-900">Ajouter un nouveau plat</h3>
                <button onclick="toggleModal(false)" class="text-gray-450 hover:text-gray-650 font-bold text-lg p-1.5">✕</button>
            </div>
            
            <form onsubmit="handleNewPlate(event)" class="space-y-4">
                <div class="space-y-1">
                    <label for="plate-name" class="text-xs font-bold text-gray-700 uppercase tracking-wider">Nom du plat</label>
                    <input type="text" id="plate-name" required placeholder="Ex: Couscous Royal" class="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-500 focus:bg-white text-gray-700">
                </div>
                <div class="space-y-1">
                    <label for="plate-price" class="text-xs font-bold text-gray-700 uppercase tracking-wider">Prix (TND)</label>
                    <input type="number" step="0.100" id="plate-price" required placeholder="Ex: 18.500" class="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-500 focus:bg-white text-gray-700">
                </div>
                <div class="space-y-1">
                    <label for="plate-description" class="text-xs font-bold text-gray-700 uppercase tracking-wider">Description</label>
                    <textarea id="plate-description" rows="2" placeholder="Garnitures, ingrédients..." class="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-500 focus:bg-white text-gray-700"></textarea>
                </div>
                <div class="space-y-1">
                    <label for="plate-category" class="text-xs font-bold text-gray-700 uppercase tracking-wider">Catégorie</label>
                    <select id="plate-category" class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-gray-700 focus:outline-none">
                        <option>Plat principal</option>
                        <option>Entrée</option>
                        <option>Dessert</option>
                        <option>Boisson</option>
                    </select>
                </div>
                <div class="pt-4 flex gap-3">
                    <button type="button" onclick="toggleModal(false)" class="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl text-xs transition-colors">Annuler</button>
                    <button type="submit" class="flex-1 py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl shadow-md shadow-brand-500/10 text-xs transition-colors">Ajouter</button>
                </div>
            </form>
        </div>
    </div>

    <!-- Interactive script -->
    <script>
        // Toggle Open Status
        function toggleRestoStatus() {
            const toggle = document.getElementById('restaurant-status-toggle');
            const label = document.getElementById('status-label');

            if (toggle.checked) {
                label.textContent = "Ouvert";
                label.className = "text-xs font-bold text-emerald-500 uppercase tracking-widest px-2 py-0.5 rounded-md bg-emerald-50";
            } else {
                label.textContent = "Fermé";
                label.className = "text-xs font-bold text-red-500 uppercase tracking-widest px-2 py-0.5 rounded-md bg-red-50";
            }
        }

        // Handle Active Orders status badges (dynamic simulation)
        function updateOrderStatus(id, action) {
            const badge = document.getElementById('status-badge-' + id);
            const acceptBtn = document.getElementById('btn-accept-' + id);
            const readyBtn = document.getElementById('btn-ready-' + id);

            if (action === 'accept') {
                if (badge) {
                    badge.textContent = "En préparation";
                    badge.className = "inline-flex px-2.5 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-800";
                }
                if (acceptBtn) acceptBtn.classList.add('hidden');
                if (readyBtn) readyBtn.classList.remove('hidden');
            } else if (action === 'ready') {
                if (badge) {
                    badge.textContent = "Prête (En attente de livreur)";
                    badge.className = "inline-flex px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800";
                }
                if (readyBtn) readyBtn.classList.add('hidden');
            }
        }

        // Modal triggers
        function toggleModal(show) {
            const modal = document.getElementById('add-plate-modal');
            if (modal) {
                if (show) {
                    modal.classList.remove('hidden');
                } else {
                    modal.classList.add('hidden');
                }
            }
        }

        // Menu Management state
        let nextMenuId = 4;

        function deleteMenuItem(id) {
            const element = document.getElementById('menu-item-' + id);
            if (element) {
                element.remove();
            }
        }

        function editMenuItem(name) {
            alert(`Édition simulée de : ${name}`);
        }

        function handleNewPlate(e) {
            e.preventDefault();
            const name = document.getElementById('plate-name').value;
            const price = parseFloat(document.getElementById('plate-price').value);
            const desc = document.getElementById('plate-description').value;

            // Create new DOM card
            const grid = document.getElementById('menu-items-grid');
            const newCard = document.createElement('div');
            const currentId = nextMenuId++;

            newCard.id = `menu-item-${currentId}`;
            newCard.className = "bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow";
            newCard.innerHTML = `
                <div class="h-40 bg-gray-100 relative">
                    <img src="https://picsum.photos/400/300?random=${currentId + 20}" alt="${name}" class="w-full h-full object-cover">
                </div>
                <div class="p-5 flex-grow flex flex-col justify-between">
                    <div>
                        <div class="flex items-baseline justify-between mb-1.5">
                            <h3 class="font-extrabold text-gray-900 text-base">${name}</h3>
                            <span class="font-black text-brand-500 text-sm">${price.toFixed(3)} TND</span>
                        </div>
                        <p class="text-xs text-gray-400 leading-relaxed mb-4">${desc || 'Plat fait maison savoureux.'}</p>
                    </div>
                    <div class="flex gap-2 pt-3 border-t border-gray-50">
                        <button onclick="editMenuItem('${name}')" class="flex-1 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-lg text-xs transition-colors">Modifier</button>
                        <button onclick="deleteMenuItem(${currentId})" class="px-3 py-2 bg-red-50 hover:bg-red-100 text-red-600 font-bold rounded-lg text-xs transition-colors">Supprimer</button>
                    </div>
                </div>
            `;

            if (grid) grid.appendChild(newCard);

            // Clean & Close
            document.getElementById('plate-name').value = '';
            document.getElementById('plate-price').value = '';
            document.getElementById('plate-description').value = '';
            toggleModal(false);
        }
    </script>
</body>
</html>
