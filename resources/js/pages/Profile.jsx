import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import api from '../api/axios';

export default function Profile() {
  const { user, logout, token } = useContext(AppContext);
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/auth');
    } else {
      setName(user.name || '');
      setPhone(user.phone || '');
      setAddress(user.address || '');
      
      if (user.role === 'client') {
        api.get('/client/commandes')
          .then(({ data }) => setOrders(data))
          .catch(() => {})
          .finally(() => setLoadingOrders(false));
      }
    }
  }, [user, navigate]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const { data } = await api.put('/auth/me', {
        name,
        phone,
        address
      });
      setSuccess('Profil mis à jour avec succès.');
      setIsEditing(false);
      // We should ideally update the user context here if there was an update user function.
      // For now, reload the page to refresh context state or just rely on next fetch.
      // But we can trigger a sync event or simply reload
      window.location.reload(); 
    } catch (err) {
      const message = err.response?.data?.message || 'Erreur lors de la mise à jour.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <>
    <main className="flex-grow flex items-center justify-center px-4 py-12 sm:py-20">
      <div className="w-full max-w-lg space-y-6">
        <div className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/50 p-8 space-y-6">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-brand-100 flex items-center justify-center text-3xl flex-shrink-0 shadow-sm">
              👤
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-gray-900">{user.name}</h1>
              <span className="inline-block mt-1 text-xs font-black uppercase tracking-widest text-brand-500 bg-brand-50 px-3 py-1 rounded-full">
                {user.role}
              </span>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm font-semibold rounded-2xl px-4 py-3">
              ⚠️ {error}
            </div>
          )}
          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 text-sm font-semibold rounded-2xl px-4 py-3">
              ✅ {success}
            </div>
          )}

          {!isEditing ? (
            <>
              <div className="space-y-3 pt-2 border-t border-gray-100">
                <InfoRow icon="✉️" label="Email" value={user.email} />
                <InfoRow icon="📱" label="Téléphone" value={user.phone || 'Non renseigné'} />
                <InfoRow icon="📍" label="Adresse" value={user.address || 'Non renseignée'} />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button onClick={() => setIsEditing(true)}
                  className="flex items-center justify-center gap-2 p-3.5 bg-gray-50 hover:bg-brand-50 border border-gray-100 hover:border-brand-200 rounded-2xl transition-all text-sm font-bold text-gray-700 hover:text-brand-600"
                >
                  <span>✏️</span> Modifier
                </button>
                {user.role === 'client' && (
                  <Link to="/panier"
                    className="flex items-center justify-center gap-2 p-3.5 bg-gray-50 hover:bg-brand-50 border border-gray-100 hover:border-brand-200 rounded-2xl transition-all text-sm font-bold text-gray-700 hover:text-brand-600"
                  >
                    <span>🛒</span> Mon Panier
                  </Link>
                )}
              </div>
            </>
          ) : (
            <form onSubmit={handleUpdate} className="space-y-4 pt-2 border-t border-gray-100">
               <Field label="Nom complet" htmlFor="name">
                <input type="text" id="name" required value={name} onChange={(e) => setName(e.target.value)} className={inputCls} />
              </Field>
              <Field label="Téléphone" htmlFor="phone">
                <input type="tel" id="phone" required value={phone} onChange={(e) => setPhone(e.target.value)} className={inputCls} />
              </Field>
              <Field label="Adresse" htmlFor="address">
                <textarea id="address" required value={address} onChange={(e) => setAddress(e.target.value)} className={inputCls} rows={2} />
              </Field>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setIsEditing(false)} className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition-all text-sm">
                  Annuler
                </button>
                <button type="submit" disabled={loading} className="flex-1 py-3 bg-brand-500 hover:bg-brand-600 disabled:opacity-60 text-white font-bold rounded-xl shadow-lg transition-all text-sm">
                  {loading ? 'Enregistrement...' : 'Enregistrer'}
                </button>
              </div>
            </form>
          )}

          <button onClick={logout}
            className="w-full py-3.5 border-2 border-red-100 hover:bg-red-50 text-red-500 font-bold rounded-xl text-sm transition-all"
          >
            🚪 Se déconnecter
          </button>
        </div>
      </div>
    </main>
      
      {/* Client Orders Section */}
      {user.role === 'client' && (
        <section className="w-full max-w-4xl mx-auto px-4 pb-20 space-y-6">
          <h2 className="text-xl font-extrabold text-gray-900">Mon historique de commandes</h2>
          
          {loadingOrders ? (
            <div className="text-center py-10 text-gray-400">Chargement...</div>
          ) : orders.length === 0 ? (
            <div className="bg-white rounded-3xl border border-gray-100 p-10 text-center shadow-sm">
              <span className="text-4xl block mb-2">🛍️</span>
              <p className="text-gray-500 font-semibold">Vous n'avez passé aucune commande.</p>
              <Link to="/restaurants" className="mt-4 inline-block text-brand-500 font-bold hover:underline">
                Découvrir nos restaurants
              </Link>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {orders.map(order => (
                <div key={order.id} className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">#{order.id}</span>
                      <OrderStatusBadge statut={order.statut} />
                    </div>
                    <h3 className="font-bold text-gray-900">{order.restaurant?.name || 'Restaurant inconnu'}</h3>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(order.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute:'2-digit' })}
                    </p>
                    <p className="text-xs text-gray-500 mt-1 truncate">
                      {(order.items || []).map(i => `${i.quantity}x ${i.name}`).join(', ')}
                    </p>
                  </div>
                  <div className="mt-5 flex justify-between items-center pt-4 border-t border-gray-50">
                    <span className="font-extrabold text-brand-500">{parseFloat(order.total).toFixed(3)} TND</span>
                    <Link to={`/suivi?id=${order.id}`} className="text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg transition-colors">
                      Détails ↗
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </>
  );
}

function OrderStatusBadge({ statut }) {
  const colors = {
    en_attente:    'bg-yellow-100 text-yellow-800',
    acceptee:      'bg-sky-100 text-sky-800',
    en_preparation: 'bg-purple-100 text-purple-800',
    prete:         'bg-indigo-100 text-indigo-800',
    en_livraison:  'bg-blue-100 text-blue-800',
    livree:        'bg-emerald-100 text-emerald-800',
    refusee:       'bg-red-100 text-red-800',
  };
  const labels = {
    en_attente:    'En attente',
    acceptee:      'Acceptée',
    en_preparation: 'En préparation',
    prete:         'Prête',
    en_livraison:  'En livraison',
    livree:        'Livrée',
    refusee:       'Refusée',
  };
  return (
    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${colors[statut] || 'bg-gray-100'}`}>
      {labels[statut] || statut}
    </span>
  );
}

const inputCls = 'w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-500 focus:bg-white transition-all text-gray-700 dark:bg-slate-900 dark:border-slate-700 dark:text-white dark:focus:bg-slate-900 dark:focus:text-white';

function Field({ label, htmlFor, children }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={htmlFor} className="text-xs font-bold text-gray-700 uppercase tracking-wider">{label}</label>
      {children}
    </div>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3 py-2.5 border-b border-gray-50 last:border-0">
      <span className="text-base w-6 flex-shrink-0 mt-0.5">{icon}</span>
      <div className="min-w-0">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{label}</p>
        <p className="text-sm font-semibold text-gray-800 mt-0.5 break-words">{value}</p>
      </div>
    </div>
  );
}
