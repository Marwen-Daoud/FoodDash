@extends('layouts.fooddash')

@section('title', 'Connexion / Inscription | FoodDash')

@section('styles')
    <style>
        .ambient-glow {
            background: radial-gradient(circle at 50% 50%, rgba(249, 115, 22, 0.05), transparent 60%);
        }
        .role-extra { display: none; }
        .role-extra.active { display: block; }
    </style>
@endsection

@section('body_class', 'ambient-glow')

@section('content')
    <!-- Main Container -->
    <main class="flex-grow flex items-center justify-center px-4 py-12 sm:py-20">
        <div class="w-full max-w-lg bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/50 p-6 sm:p-10 space-y-6 relative overflow-hidden">

            <!-- Ambient top glow inside card -->
            <div class="absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-24 bg-brand-100 blur-2xl rounded-full opacity-60"></div>

            <!-- Error / success alert -->
            <div id="auth-alert" class="hidden rounded-xl px-4 py-3 text-sm font-semibold"></div>

            <!-- Tab Headers -->
            <div class="relative flex border-b border-gray-100 text-center font-bold text-sm sm:text-base">
                <button id="tab-login-btn" onclick="switchTab('login')" class="flex-1 pb-4 text-brand-500 border-b-2 border-brand-500 transition-all duration-200">
                    Se connecter
                </button>
                <button id="tab-register-btn" onclick="switchTab('register')" class="flex-1 pb-4 text-gray-400 border-b border-transparent hover:text-gray-600 transition-all duration-200">
                    S'inscrire
                </button>
            </div>

            <!-- ===== FORM: LOGIN ===== -->
            <form id="form-login" onsubmit="handleLogin(event)" class="space-y-5">
                <div class="space-y-1.5">
                    <label for="login-email" class="text-xs font-bold text-gray-700 uppercase tracking-wider">Email</label>
                    <input type="email" id="login-email" required placeholder="nom@exemple.com"
                           class="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-500 focus:bg-white transition-all text-gray-700">
                </div>
                <div class="space-y-1.5">
                    <div class="flex justify-between items-center">
                        <label for="login-password" class="text-xs font-bold text-gray-700 uppercase tracking-wider">Mot de passe</label>
                        <a href="#" class="text-xs text-brand-500 hover:text-brand-600 font-semibold">Mot de passe oublié ?</a>
                    </div>
                    <input type="password" id="login-password" required placeholder="••••••••"
                           class="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-500 focus:bg-white transition-all text-gray-700">
                </div>

                <!-- Remember me -->
                <div class="flex items-center">
                    <input type="checkbox" id="remember-me" class="h-4 w-4 text-brand-500 focus:ring-brand-500/20 border-gray-300 rounded">
                    <label for="remember-me" class="ml-2 text-xs font-semibold text-gray-500 select-none">Se souvenir de moi</label>
                </div>

                <button type="submit" id="login-btn"
                        class="w-full py-4 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl shadow-lg shadow-brand-500/20 active:scale-[0.99] transition-all duration-150 text-sm disabled:opacity-60 disabled:cursor-not-allowed">
                    Se connecter
                </button>
            </form>

            <!-- ===== FORM: REGISTER ===== -->
            <form id="form-register" onsubmit="handleRegister(event)" class="hidden space-y-4">

                <!-- Common fields -->
                <div class="space-y-1.5">
                    <label for="reg-name" class="text-xs font-bold text-gray-700 uppercase tracking-wider">Nom Complet</label>
                    <input type="text" id="reg-name" required placeholder="Ex: Slim Ben Ali"
                           class="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-500 focus:bg-white transition-all text-gray-700">
                </div>
                <div class="space-y-1.5">
                    <label for="reg-email" class="text-xs font-bold text-gray-700 uppercase tracking-wider">Adresse Email</label>
                    <input type="email" id="reg-email" required placeholder="nom@exemple.com"
                           class="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-500 focus:bg-white transition-all text-gray-700">
                </div>
                <div class="space-y-1.5">
                    <label for="reg-phone" class="text-xs font-bold text-gray-700 uppercase tracking-wider">Téléphone</label>
                    <input type="tel" id="reg-phone" required placeholder="+216 XX XXX XXX"
                           class="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-500 focus:bg-white transition-all text-gray-700">
                </div>
                <div class="space-y-1.5">
                    <label for="reg-address" class="text-xs font-bold text-gray-700 uppercase tracking-wider">Adresse</label>
                    <input type="text" id="reg-address" required placeholder="Ex: 12 Rue de la Liberté, Tunis"
                           class="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-500 focus:bg-white transition-all text-gray-700">
                </div>
                <div class="space-y-1.5">
                    <label for="reg-password" class="text-xs font-bold text-gray-700 uppercase tracking-wider">Mot de passe</label>
                    <input type="password" id="reg-password" required placeholder="Minimum 8 caractères"
                           class="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-500 focus:bg-white transition-all text-gray-700">
                </div>
                <div class="space-y-1.5">
                    <label for="reg-password-confirm" class="text-xs font-bold text-gray-700 uppercase tracking-wider">Confirmer le mot de passe</label>
                    <input type="password" id="reg-password-confirm" required placeholder="Répétez votre mot de passe"
                           class="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-500 focus:bg-white transition-all text-gray-700">
                </div>
                <div class="space-y-1.5">
                    <label for="reg-role" class="text-xs font-bold text-gray-700 uppercase tracking-wider">Vous êtes ?</label>
                    <select id="reg-role" onchange="onRoleChange()"
                            class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold text-gray-700 focus:outline-none focus:border-brand-500 focus:bg-white transition-all">
                        <option value="client" selected>Client (Pour commander des repas)</option>
                        <option value="restaurant">Gérant de Restaurant (Gérer le menu &amp; commandes)</option>
                        <option value="livreur">Livreur (Livrer des repas &amp; générer des gains)</option>
                    </select>
                </div>

                <!-- Restaurant-specific fields -->
                <div id="extras-restaurant" class="role-extra space-y-4">
                    <div class="space-y-1.5">
                        <label for="reg-restaurant-name" class="text-xs font-bold text-gray-700 uppercase tracking-wider">Nom du Restaurant</label>
                        <input type="text" id="reg-restaurant-name" placeholder="Ex: Chez Hassen"
                               class="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-500 focus:bg-white transition-all text-gray-700">
                    </div>
                    <div class="space-y-1.5">
                        <label for="reg-category" class="text-xs font-bold text-gray-700 uppercase tracking-wider">Catégorie</label>
                        <input type="text" id="reg-category" placeholder="Ex: Tunisien, Pizza, Burger…"
                               class="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-500 focus:bg-white transition-all text-gray-700">
                    </div>
                </div>

                <!-- Livreur-specific fields -->
                <div id="extras-livreur" class="role-extra space-y-4">
                    <div class="space-y-1.5">
                        <label for="reg-cin" class="text-xs font-bold text-gray-700 uppercase tracking-wider">CIN</label>
                        <input type="text" id="reg-cin" placeholder="Ex: 12345678"
                               class="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-500 focus:bg-white transition-all text-gray-700">
                    </div>
                    <div class="space-y-1.5">
                        <label for="reg-vehicle" class="text-xs font-bold text-gray-700 uppercase tracking-wider">Type de véhicule</label>
                        <input type="text" id="reg-vehicle" placeholder="Ex: Moto, Voiture, Vélo"
                               class="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-500 focus:bg-white transition-all text-gray-700">
                    </div>
                    <div class="space-y-1.5">
                        <label for="reg-zone" class="text-xs font-bold text-gray-700 uppercase tracking-wider">Zone de livraison</label>
                        <input type="text" id="reg-zone" placeholder="Ex: Tunis Centre, Ariana"
                               class="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-500 focus:bg-white transition-all text-gray-700">
                    </div>
                </div>

                <button type="submit" id="register-btn"
                        class="w-full py-4 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl shadow-lg shadow-brand-500/20 active:scale-[0.99] transition-all duration-150 text-sm disabled:opacity-60 disabled:cursor-not-allowed">
                    Créer mon compte
                </button>
            </form>

            <!-- SSO / Alternate buttons -->
            <div class="relative flex py-2 items-center">
                <div class="flex-grow border-t border-gray-100"></div>
                <span class="flex-shrink mx-4 text-xs font-semibold text-gray-400">Ou continuer avec</span>
                <div class="flex-grow border-t border-gray-100"></div>
            </div>

            <div class="grid grid-cols-2 gap-4">
                <button onclick="mockSso('Google')" class="flex items-center justify-center space-x-2 py-3 border border-gray-100 rounded-xl hover:bg-gray-50 text-xs font-bold text-gray-700 active:scale-95 transition-all">
                    <span>Google</span>
                </button>
                <button onclick="mockSso('Facebook')" class="flex items-center justify-center space-x-2 py-3 border border-gray-100 rounded-xl hover:bg-gray-50 text-xs font-bold text-gray-700 active:scale-95 transition-all">
                    <span>Facebook</span>
                </button>
            </div>
        </div>
    </main>
@endsection

@section('scripts')
    <script>
        // ── Tab Switcher ──────────────────────────────────────────
        function switchTab(target) {
            const loginBtn     = document.getElementById('tab-login-btn');
            const registerBtn  = document.getElementById('tab-register-btn');
            const formLogin    = document.getElementById('form-login');
            const formRegister = document.getElementById('form-register');
            clearAlert();

            if (target === 'login') {
                loginBtn.className    = "flex-1 pb-4 text-brand-500 border-b-2 border-brand-500 transition-all duration-200";
                registerBtn.className = "flex-1 pb-4 text-gray-400 border-b border-transparent hover:text-gray-600 transition-all duration-200";
                formLogin.classList.remove('hidden');
                formRegister.classList.add('hidden');
            } else {
                registerBtn.className = "flex-1 pb-4 text-brand-500 border-b-2 border-brand-500 transition-all duration-200";
                loginBtn.className    = "flex-1 pb-4 text-gray-400 border-b border-transparent hover:text-gray-600 transition-all duration-200";
                formRegister.classList.remove('hidden');
                formLogin.classList.add('hidden');
            }
        }

        // ── Alert helpers ─────────────────────────────────────────
        function showAlert(msg, type) {
            const el = document.getElementById('auth-alert');
            el.textContent = msg;
            el.className = type === 'error'
                ? 'rounded-xl px-4 py-3 text-sm font-semibold bg-red-50 text-red-700 border border-red-200'
                : 'rounded-xl px-4 py-3 text-sm font-semibold bg-green-50 text-green-700 border border-green-200';
            el.classList.remove('hidden');
            el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        function clearAlert() {
            document.getElementById('auth-alert').classList.add('hidden');
        }

        // ── Role-specific extra fields ────────────────────────────
        function onRoleChange() {
            const role = document.getElementById('reg-role').value;
            document.querySelectorAll('.role-extra').forEach(el => el.classList.remove('active'));
            if (role === 'restaurant') document.getElementById('extras-restaurant').classList.add('active');
            if (role === 'livreur')    document.getElementById('extras-livreur').classList.add('active');
        }

        // ── Redirect based on user role ───────────────────────────
        function redirectByRole(role) {
            if (role === 'restaurant') {
                window.location.href = "{{ route('fooddash.dashboard-restaurant') }}";
            } else if (role === 'livreur') {
                window.location.href = "{{ route('fooddash.dashboard-livreur') }}";
            } else {
                window.location.href = "{{ route('fooddash.index') }}";
            }
        }

        // ── LOGIN ─────────────────────────────────────────────────
        async function handleLogin(e) {
            e.preventDefault();
            clearAlert();

            const btn      = document.getElementById('login-btn');
            const email    = document.getElementById('login-email').value.trim();
            const password = document.getElementById('login-password').value;

            btn.disabled    = true;
            btn.textContent = 'Connexion en cours…';

            try {
                const res = await fetch('/api/auth/login', {
                    method:  'POST',
                    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                    body:    JSON.stringify({ email, password }),
                });

                const data = await res.json();

                if (!res.ok) {
                    const msg = data.errors?.email?.[0]
                             || data.errors?.password?.[0]
                             || data.message
                             || 'Une erreur est survenue.';
                    showAlert(msg, 'error');
                    return;
                }

                // Persist session
                localStorage.setItem('fooddash_token', data.token);
                localStorage.setItem('fooddash_user',  JSON.stringify(data.user));

                redirectByRole(data.user.role);

            } catch (err) {
                showAlert('Impossible de contacter le serveur. Vérifiez votre connexion.', 'error');
            } finally {
                btn.disabled    = false;
                btn.textContent = 'Se connecter';
            }
        }

        // ── REGISTER ──────────────────────────────────────────────
        async function handleRegister(e) {
            e.preventDefault();
            clearAlert();

            const btn      = document.getElementById('register-btn');
            const role     = document.getElementById('reg-role').value;
            const password = document.getElementById('reg-password').value;
            const confirm  = document.getElementById('reg-password-confirm').value;

            if (password !== confirm) {
                showAlert('Les mots de passe ne correspondent pas.', 'error');
                return;
            }

            const payload = {
                name:                  document.getElementById('reg-name').value.trim(),
                email:                 document.getElementById('reg-email').value.trim(),
                phone:                 document.getElementById('reg-phone').value.trim(),
                address:               document.getElementById('reg-address').value.trim(),
                password:              password,
                password_confirmation: confirm,
                role:                  role,
            };

            if (role === 'restaurant') {
                payload.restaurant_name = document.getElementById('reg-restaurant-name').value.trim();
                payload.category        = document.getElementById('reg-category').value.trim();
            }
            if (role === 'livreur') {
                payload.cin           = document.getElementById('reg-cin').value.trim();
                payload.vehicle_type  = document.getElementById('reg-vehicle').value.trim();
                payload.delivery_zone = document.getElementById('reg-zone').value.trim();
            }

            btn.disabled    = true;
            btn.textContent = 'Création en cours…';

            try {
                const res = await fetch('/api/auth/register', {
                    method:  'POST',
                    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                    body:    JSON.stringify(payload),
                });

                const data = await res.json();

                if (!res.ok) {
                    let msg = data.message || 'Une erreur est survenue.';
                    if (data.errors) {
                        const firstKey = Object.keys(data.errors)[0];
                        msg = data.errors[firstKey][0];
                    }
                    showAlert(msg, 'error');
                    return;
                }

                // Success — show server message and switch to login
                showAlert(data.message || 'Compte créé avec succès ! Vous pouvez vous connecter.', 'success');
                switchTab('login');

            } catch (err) {
                showAlert('Impossible de contacter le serveur. Vérifiez votre connexion.', 'error');
            } finally {
                btn.disabled    = false;
                btn.textContent = 'Créer mon compte';
            }
        }

        function mockSso(provider) {
            showAlert(`La connexion via ${provider} n'est pas encore disponible.`, 'error');
        }
    </script>
@endsection
