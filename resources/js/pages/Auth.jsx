import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import api from '../api/axios';

export default function Auth() {
  const { user, login, register, forgotPassword, resetPassword: resetPasswordAction, logout, resendVerification } = useContext(AppContext);
  const [tab, setTab] = useState('login');

  // Login fields
  const [loginEmail, setLoginEmail]       = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register fieldsfix t
  const [regName, setRegName]                       = useState('');
  const [regEmail, setRegEmail]                     = useState('');
  const [regPhone, setRegPhone]                     = useState('');
  const [regAddress, setRegAddress]                 = useState('');
  const [regPassword, setRegPassword]               = useState('');
  const [regPasswordConfirm, setRegPasswordConfirm] = useState('');
  const [regRole, setRegRole]                       = useState('client');
  const [regRestaurantName, setRegRestaurantName]   = useState('');
  const [regCategory, setRegCategory]               = useState('traditionnel');
  const [regCin, setRegCin]                         = useState('');
  const [regVehicleType, setRegVehicleType]         = useState('Moto');
  const [regDeliveryZone, setRegDeliveryZone]       = useState('Tunis et environs');
  const [regRestaurantImage, setRegRestaurantImage] = useState(null);
  const [uploadingImage, setUploadingImage]         = useState(false);

  // Reset fields
  const [resetEmail, setResetEmail]                 = useState('');
  const [resetToken, setResetToken]                 = useState('');
  const [resetNewPassword, setResetNewPassword]           = useState('');
  const [resetPasswordConfirm, setResetPasswordConfirm] = useState('');
  const [resetMessage, setResetMessage]             = useState('');
  const [resetCodeInfo, setResetCodeInfo]           = useState('');
  const [resetRequested, setResetRequested]         = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const [pendingApproval, setPendingApproval] = useState(false);
  const [verifyMsg, setVerifyMsg] = useState('');
  const [resending, setResending] = useState(false);

  const navigate = useNavigate();

  // Redirect restaurant/livreur to their dashboards — clients stay here
  useEffect(() => {
    if (user) {
      if (user.role === 'restaurant') navigate('/dashboard-restaurant');
      else if (user.role === 'livreur') navigate('/dashboard-livreur');
      else navigate('/');
    }
  }, [user, navigate]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setVerifyMsg('');
    setLoading(true);
    const result = await login({ email: loginEmail, password: loginPassword });
    setLoading(false);
    if (!result.success) {
      setError(result.error);
    } else if (result.user && !result.user.email_verified_at) {
      logout();
      setVerifyMsg('Votre adresse email n\'a pas encore été vérifiée. Veuillez vérifier votre boîte de réception ou cliquer sur "Renvoyer l\'email".');
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Basic phone validation (digits, spaces, +, -)
    if (regPhone && !/^[+\d\s\-()]{6,20}$/.test(regPhone)) {
      setError('Numéro de téléphone invalide.');
      return;
    }
    if (regPassword !== regPasswordConfirm) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }

    if (regRole === 'restaurant' && !regRestaurantName.trim()) {
      setError('Nom du restaurant obligatoire.');
      return;
    }

    if (regRole === 'livreur' && !regCin.trim()) {
      setError('Numéro CIN obligatoire pour les livreurs.');
      return;
    }
    if (regRole === 'livreur' && !/^[0-9]{8,12}$/.test(regCin.trim())) {
      setError('Numéro CIN invalide (8 à 12 chiffres).');
      return;
    }
    if (regRole === 'livreur' && !regVehicleType.trim()) {
      setError('Type de véhicule obligatoire pour les livreurs.');
      return;
    }
    if (regRole === 'livreur' && !regDeliveryZone.trim()) {
      setError('Zone de livraison obligatoire pour les livreurs.');
      return;
    }

    let imageUrl = undefined;
    if (regRole === 'restaurant' && regRestaurantImage) {
      setUploadingImage(true);
      try {
        const formData = new FormData();
        formData.append('file', regRestaurantImage);
        formData.append('folder', 'restaurants');
        const { data } = await api.post('/upload', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        imageUrl = data.url;
      } catch (err) {
        setError('Erreur lors du téléchargement de l\'image.');
        setUploadingImage(false);
        return;
      }
      setUploadingImage(false);
    }

    setLoading(true);
    const result = await register({
      name:                  regName,
      email:                 regEmail,
      phone:                 regPhone,
      address:               regAddress,
      cin:                   regRole === 'livreur' ? regCin : undefined,
      image:                 imageUrl,
      password:              regPassword,
      password_confirmation: regPasswordConfirm,
      role:                  regRole,
      restaurant_name:       regRole === 'restaurant' ? regRestaurantName : undefined,
      category:              regRole === 'restaurant' ? regCategory : undefined,
      vehicle_type:          regRole === 'livreur' ? regVehicleType : undefined,
      delivery_zone:         regRole === 'livreur' ? regDeliveryZone : undefined,
    });
    setLoading(false);
    if (!result.success) {
      setError(result.error);
    } else if (result.pending) {
      setPendingApproval(true);
    } else if (result.token && result.user) {
      // Auto-login for auto-verified users (local/dev)
      login({ email: regEmail, password: regPassword });
    } else {
      setVerifyMsg('Un email de vérification vous a été envoyé. Veuillez cliquer sur le lien dans l\'email pour activer votre compte.');
    }
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResetMessage('');
    setResetCodeInfo('');

    if (!resetEmail) {
      setError('Entrez votre adresse email pour réinitialiser le mot de passe.');
      return;
    }

    setLoading(true);
    const result = await forgotPassword({ email: resetEmail });
    setLoading(false);

    if (!result.success) {
      setError(result.error);
      return;
    }

    setResetRequested(true);
    setResetMessage(result.message);
    if (result.token) {
      setResetCodeInfo(`Code de réinitialisation : ${result.token}`);
      setResetToken(result.token);
    }
  };

  const handleResetSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResetMessage('');

    if (!resetEmail || !resetToken || !resetNewPassword || !resetPasswordConfirm) {
      setError('Veuillez remplir tous les champs de réinitialisation.');
      return;
    }

    if (resetNewPassword !== resetPasswordConfirm) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }

    setLoading(true);
    const result = await resetPasswordAction({
      email: resetEmail,
      token: resetToken,
      password: resetNewPassword,
      password_confirmation: resetPasswordConfirm,
    });
    setLoading(false);

    if (!result.success) {
      setError(result.error);
      return;
    }

    setResetMessage(result.message);
    setResetRequested(false);
    setResetToken('');
    setResetNewPassword('');
    setResetPasswordConfirm('');
  };

  // ── LOGIN / REGISTER FORM ─────────────────────────────────────────────────
  return (
    <main className="flex-grow flex items-center justify-center px-4 py-12 sm:py-20 ambient-glow">
      <div className="w-full max-w-lg bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/50 p-6 sm:p-10 space-y-8 relative overflow-hidden">

        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-24 bg-brand-100 blur-2xl rounded-full opacity-60"></div>

        {/* Tabs */}
        <div className="relative flex border-b border-gray-100 font-bold text-sm sm:text-base">
          <button onClick={() => { setTab('login'); setError(''); setResetMessage(''); }}
            className={`flex-1 pb-4 text-center transition-all duration-200 ${tab === 'login' ? 'text-brand-500 border-b-2 border-brand-500' : 'text-gray-400 hover:text-gray-600'}`}
          >
            Se connecter
          </button>
          <button onClick={() => { setTab('register'); setError(''); setResetMessage(''); }}
            className={`flex-1 pb-4 text-center transition-all duration-200 ${tab === 'register' ? 'text-brand-500 border-b-2 border-brand-500' : 'text-gray-400 hover:text-gray-600'}`}
          >
            S'inscrire
          </button>
          <button onClick={() => { setTab('forgot'); setError(''); setResetMessage(''); }}
            className={`flex-1 pb-4 text-center transition-all duration-200 ${tab === 'forgot' ? 'text-brand-500 border-b-2 border-brand-500' : 'text-gray-400 hover:text-gray-600'}`}
          >
            Mot de passe oublié
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm font-semibold rounded-2xl px-4 py-3">
            ⚠️ {error}
          </div>
        )}

        {/* Verification message */}
        {verifyMsg && (
          <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 text-sm rounded-2xl px-4 py-4 space-y-2">
            <p className="font-bold text-base">📧 {verifyMsg}</p>
            <button
              type="button"
              disabled={resending}
              onClick={async () => {
                setResending(true);
                const result = await resendVerification();
                setResending(false);
                if (result.success) {
                  setVerifyMsg('Email de vérification renvoyé ! Vérifiez votre boîte de réception.');
                }
              }}
              className="text-xs font-bold text-yellow-700 underline disabled:opacity-50"
            >
              {resending ? 'Envoi en cours...' : 'Renvoyer l\'email de vérification'}
            </button>
          </div>
        )}

        {/* Pending approval */}
        {pendingApproval && (
          <div className="bg-blue-50 border border-blue-200 text-blue-800 text-sm rounded-2xl px-4 py-4 space-y-2">
            <p className="font-bold text-base">✅ Demande envoyée !</p>
            <p>{regRole === 'restaurant'
              ? 'Votre restaurant a bien été enregistré. Un administrateur examinera votre demande et vous contactera par email pour validation.'
              : 'Votre compte livreur a bien été créé. Un administrateur examinera votre demande et vous contactera par email pour validation.'}</p>
            <p className="text-xs text-blue-600">Une fois approuvé, vous pourrez vous connecter avec vos identifiants.</p>
            <button
              onClick={() => { setPendingApproval(false); setTab('login'); }}
              className="mt-2 text-xs font-bold text-blue-700 underline"
            >
              Retour à la connexion
            </button>
          </div>
        )}

        {/* ── LOGIN ── */}
        {!pendingApproval && tab === 'login' ? (
          <form onSubmit={handleLoginSubmit} className="space-y-5">

            <Field label="Email" htmlFor="login-email">
              <input type="email" id="login-email" required autoComplete="email"
                value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="nom@exemple.com"
                className={inputCls}
              />
            </Field>

            <Field label="Mot de passe" htmlFor="login-password">
              <input type="password" id="login-password" required autoComplete="current-password"
                value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className={inputCls}
              />
            </Field>

            <button type="submit" disabled={loading} className={btnCls}>
              {loading ? 'Connexion en cours...' : 'Se connecter'}
            </button>

            <button
              type="button"
              onClick={() => { setTab('forgot'); setError(''); setResetMessage(''); }}
              className="w-full text-center text-sm text-brand-600 hover:text-brand-700 underline"
            >
              Mot de passe oublié ?
            </button>

            {/* Demo hint */}
            <div className="bg-orange-50 border border-orange-100 rounded-2xl p-4 text-xs text-orange-800 space-y-1">
              <p className="font-bold">💡 Comptes de démonstration :</p>
              <p><Mono>client@fooddash.tn</Mono> / <Mono>password123</Mono> — Client</p>
              <p><Mono>resto@fooddash.tn</Mono> / <Mono>password123</Mono> — Restaurant (approuvé)</p>
              <p><Mono>livreur@fooddash.tn</Mono> / <Mono>password123</Mono> — Livreur</p>
              <p><Mono>admin@fooddash.tn</Mono> / <Mono>admin123</Mono> — Admin</p>
            </div>
          </form>

        ) : !pendingApproval && tab === 'forgot' ? (
          <form onSubmit={handleForgotSubmit} className="space-y-5">

            <Field label="Adresse email" htmlFor="reset-email">
              <input type="email" id="reset-email" required autoComplete="email"
                value={resetEmail} onChange={(e) => setResetEmail(e.target.value)}
                placeholder="nom@exemple.com"
                className={inputCls}
              />
            </Field>

            <button type="submit" disabled={loading} className={btnCls}>
              {loading ? 'Envoi en cours...' : 'Demander la réinitialisation'}
            </button>

            {resetMessage && (
              <div className="bg-blue-50 border border-blue-100 rounded-2xl px-4 py-3 text-sm text-blue-800">
                {resetMessage}
              </div>
            )}

            {resetCodeInfo && (
              <div className="bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-sm text-gray-700">
                {resetCodeInfo}
              </div>
            )}

            {resetRequested && (
              <div className="space-y-4 pt-2 border-t border-gray-100">
                <Field label="Code de réinitialisation" htmlFor="reset-token">
                  <input type="text" id="reset-token" required
                    value={resetToken} onChange={(e) => setResetToken(e.target.value)}
                    placeholder="Code reçu par email ou log"
                    className={inputCls}
                  />
                </Field>

                <Field label="Nouveau mot de passe" htmlFor="reset-password">
                  <input type="password" id="reset-password" required autoComplete="new-password"
                    value={resetNewPassword} onChange={(e) => setResetNewPassword(e.target.value)}
                    placeholder="Min. 8 caractères"
                    className={inputCls}
                  />
                </Field>

                <Field label="Confirmer" htmlFor="reset-password-confirm">
                  <input type="password" id="reset-password-confirm" required autoComplete="new-password"
                    value={resetPasswordConfirm} onChange={(e) => setResetPasswordConfirm(e.target.value)}
                    placeholder="Répétez"
                    className={inputCls}
                  />
                </Field>

                <button type="button" onClick={handleResetSubmit} disabled={loading} className={btnCls}>
                  {loading ? 'Réinitialisation...' : 'Réinitialiser mon mot de passe'}
                </button>
              </div>
            )}
          </form>

        ) : (
        /* ── REGISTER ── */
          !pendingApproval && (
          <form onSubmit={handleRegisterSubmit} className="space-y-4">

            <Field label="Nom complet *" htmlFor="reg-name">
              <input type="text" id="reg-name" required autoComplete="name"
                value={regName} onChange={(e) => setRegName(e.target.value)}
                placeholder="Ex: Slim Ben Ali"
                className={inputCls}
              />
            </Field>

            <Field label="Adresse email *" htmlFor="reg-email">
              <input type="email" id="reg-email" required autoComplete="email"
                value={regEmail} onChange={(e) => setRegEmail(e.target.value)}
                placeholder="slim@exemple.com"
                className={inputCls}
              />
            </Field>

            <Field label="Numéro de téléphone *" htmlFor="reg-phone">
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm select-none">📱</span>
                <input type="tel" id="reg-phone" required autoComplete="tel"
                  value={regPhone} onChange={(e) => setRegPhone(e.target.value)}
                  placeholder="+216 XX XXX XXX"
                  className={`${inputCls} pl-10`}
                />
              </div>
            </Field>

            <Field label="Adresse de livraison *" htmlFor="reg-address">
              <div className="relative">
                <span className="absolute left-4 top-3 text-gray-400 text-sm select-none">📍</span>
                <textarea id="reg-address" rows={2} required autoComplete="street-address"
                  value={regAddress} onChange={(e) => setRegAddress(e.target.value)}
                  placeholder="Ex: Rue du Lac Biwa, Les Berges du Lac 1, Tunis"
                  className={`${inputCls} pl-10 resize-none`}
                />
              </div>
            </Field>

            <Field label="Vous êtes ?" htmlFor="reg-role">
              <select id="reg-role" value={regRole} onChange={(e) => setRegRole(e.target.value)}
                className={`${inputCls} font-semibold`}
              >
                <option value="client">🧑 Client — Commander des repas</option>
                <option value="restaurant">🍴 Gérant de Restaurant</option>
                <option value="livreur">🛵 Livreur</option>
              </select>
            </Field>

            {/* Livreur-specific fields */}
            {regRole === 'livreur' && (
              <>
                <Field label="Numéro CIN *" htmlFor="reg-cin">
                  <input type="text" id="reg-cin" required
                    value={regCin} onChange={(e) => setRegCin(e.target.value)}
                    placeholder="Ex: 12345678"
                    className={inputCls}
                  />
                </Field>

                <Field label="Type de véhicule *" htmlFor="reg-vehicle-type">
                  <input type="text" id="reg-vehicle-type" required
                    value={regVehicleType} onChange={(e) => setRegVehicleType(e.target.value)}
                    placeholder="Ex: Moto, Vélo, Voiture"
                    className={inputCls}
                  />
                </Field>

                <Field label="Zone de livraison *" htmlFor="reg-delivery-zone">
                  <input type="text" id="reg-delivery-zone" required
                    value={regDeliveryZone} onChange={(e) => setRegDeliveryZone(e.target.value)}
                    placeholder="Ex: Tunis et environs"
                    className={inputCls}
                  />
                </Field>

                <div className="bg-blue-50 border border-blue-200 rounded-2xl p-3 text-xs text-blue-800">
                  ℹ️ En tant que livreur, vous pourrez voir les commandes disponibles immédiatement après inscription.
                </div>
              </>
            )}

            {/* Restaurant-specific fields */}
            {regRole === 'restaurant' && (
              <>
                <Field label="Nom du restaurant *" htmlFor="reg-restaurant-name">
                  <input type="text" id="reg-restaurant-name" required
                    value={regRestaurantName} onChange={(e) => setRegRestaurantName(e.target.value)}
                    placeholder="Ex: Restaurant Traditionnel"
                    className={inputCls}
                  />
                </Field>

                <Field label="Catégorie *" htmlFor="reg-category">
                  <select id="reg-category" value={regCategory} onChange={(e) => setRegCategory(e.target.value)}
                    className={`${inputCls} font-semibold`}
                  >
                    <option value="traditionnel">Traditionnel Tunisien</option>
                    <option value="pizza">Pizza & Italien</option>
                    <option value="burger">Burger & Fast-Food</option>
                    <option value="sushi">Sushi & Asiatique</option>
                    <option value="dessert">Desserts & Pâtisserie</option>
                    <option value="autre">Autre</option>
                  </select>
                </Field>

                <Field label="Photo du restaurant" htmlFor="reg-restaurant-image">
                  <input type="file" id="reg-restaurant-image" accept="image/*"
                    onChange={(e) => setRegRestaurantImage(e.target.files[0])}
                    className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-brand-50 file:text-brand-700 hover:file:bg-brand-100"
                  />
                  {uploadingImage && <p className="text-xs text-gray-400 mt-1">Téléchargement...</p>}
                </Field>

                <div className="bg-blue-50 border border-blue-200 rounded-2xl p-3 text-xs text-blue-800">
                  ℹ️ Votre restaurant sera en attente de validation par l'administrateur avant de pouvoir accepter des commandes.
                </div>
              </>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Mot de passe *" htmlFor="reg-password">
                <input type="password" id="reg-password" required minLength={8} autoComplete="new-password"
                  value={regPassword} onChange={(e) => setRegPassword(e.target.value)}
                  placeholder="Min. 8 caractères"
                  className={inputCls}
                />
              </Field>
              <Field label="Confirmer *" htmlFor="reg-password-confirm">
                <input type="password" id="reg-password-confirm" required autoComplete="new-password"
                  value={regPasswordConfirm} onChange={(e) => setRegPasswordConfirm(e.target.value)}
                  placeholder="Répétez"
                  className={inputCls}
                />
              </Field>
            </div>

            <p className="text-xs text-gray-400 -mt-1">* Champs obligatoires</p>

            <button type="submit" disabled={loading} className={btnCls}>
              {loading ? 'Création du compte...' : 'Créer mon compte'}
            </button>
          </form>
          )
        )}
      </div>
    </main>
  );
}

// ── Small helpers ─────────────────────────────────────────────────────────────

const inputCls = 'w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-500 focus:bg-white transition-all text-gray-700 dark:bg-slate-900 dark:border-slate-700 dark:text-white dark:focus:bg-slate-900 dark:focus:text-white';
const btnCls   = 'w-full py-4 bg-brand-500 hover:bg-brand-600 disabled:opacity-60 text-white font-bold rounded-xl shadow-lg shadow-brand-500/20 active:scale-[0.99] transition-all duration-150 text-sm';

function Field({ label, htmlFor, children }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={htmlFor} className="text-xs font-bold text-gray-700 uppercase tracking-wider">
        {label}
      </label>
      {children}
    </div>
  );
}

function Mono({ children }) {
  return <code className="bg-orange-100/60 px-1 py-0.5 rounded font-mono font-bold">{children}</code>;
}
