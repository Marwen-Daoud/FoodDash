import React, { useContext, useState, useEffect, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import api from '../api/axios';

export default function DashboardLivreur() {
  const { user, logout } = useContext(AppContext);
  const navigate = useNavigate();

  const [available, setAvailable]           = useState([]);
  const [activeDelivery, setActiveDelivery] = useState(null);
  const [loadingAvail, setLoadingAvail]     = useState(true);
  const [actionError, setActionError]       = useState('');
  const [gpsStatus, setGpsStatus]           = useState('idle'); // idle | active | denied

  const [statsCount, setStatsCount]       = useState(8);
  const [statsEarnings, setStatsEarnings] = useState(32.000);

  // Redirect if not livreur
  useEffect(() => {
    if (user && user.role !== 'livreur') navigate('/');
    if (!user) navigate('/auth');
  }, [user, navigate]);

  const fetchDeliveries = useCallback(() => {
    const params = {};
    // Try to get GPS for distance-based sorting
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          params.lat = pos.coords.latitude;
          params.lng = pos.coords.longitude;
          doFetch(params);
        },
        () => doFetch(params),
        { timeout: 3000 }
      );
    } else {
      doFetch(params);
    }
  }, [user?.id]);

  const doFetch = (params) => {
    api.get('/commandes-disponibles', { params })
      .then(({ data }) => {
        const mine = data.find((o) => o.statut === 'en_livraison' && o.livreur_id === user?.id);
        const open = data.filter((o) => o.statut === 'prete');
        setActiveDelivery(mine || null);
        setAvailable(open);
      })
      .catch(() => {})
      .finally(() => setLoadingAvail(false));
  };

  useEffect(() => {
    fetchDeliveries();
    const interval = setInterval(fetchDeliveries, 10000);
    return () => clearInterval(interval);
  }, [fetchDeliveries]);

  // ── Broadcast GPS position every 5s when actively delivering ──────────────
  useEffect(() => {
    if (!activeDelivery) return;

    let simLat = 36.8065; // Tunis Center starting lat
    let simLng = 10.1815; // Tunis Center starting lng

    const broadcastGps = () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            api.put(`/commandes/${activeDelivery.id}/gps`, {
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
            }).catch(() => {});
            setGpsStatus('active');
          },
          () => {
            // Geolocation failed or denied -> Use simulated fallback
            setGpsStatus('simulated');
            simLat += (Math.random() - 0.45) * 0.0005;
            simLng += (Math.random() - 0.45) * 0.0005;
            api.put(`/commandes/${activeDelivery.id}/gps`, {
              lat: simLat,
              lng: simLng,
            }).catch(() => {});
          }
        );
      } else {
        // Geolocation API not supported -> Use simulated fallback
        setGpsStatus('simulated');
        simLat += (Math.random() - 0.45) * 0.0005;
        simLng += (Math.random() - 0.45) * 0.0005;
        api.put(`/commandes/${activeDelivery.id}/gps`, {
          lat: simLat,
          lng: simLng,
        }).catch(() => {});
      }
    };

    broadcastGps(); // immediate first call
    const gpsInterval = setInterval(broadcastGps, 5000);
    return () => { clearInterval(gpsInterval); setGpsStatus('idle'); };
  }, [activeDelivery?.id]);

  const handleAccept = async (order) => {
    setActionError('');
    try {
      const { data } = await api.put(`/commandes/${order.id}/statut`, { statut: 'en_livraison' });
      setActiveDelivery(data);
      setAvailable((prev) => prev.filter((o) => o.id !== order.id));
    } catch (err) {
      setActionError(err.response?.data?.message || 'Impossible d\'accepter cette course.');
    }
  };

  const handleComplete = async () => {
    if (!activeDelivery) return;
    setActionError('');
    try {
      const { data } = await api.put(`/commandes/${activeDelivery.id}/statut`, { statut: 'livree' });
      setStatsCount((prev) => prev + 1);
      setStatsEarnings((prev) => prev + 4.5);
      setActiveDelivery(null);
      // Refresh available list
      fetchDeliveries();
    } catch (err) {
      setActionError(err.response?.data?.message || 'Impossible de marquer comme livré.');
    }
  };

  const handleLogout = async (e) => {
    e.preventDefault();
    await logout();
    navigate('/auth');
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-50/50 dark:bg-slate-950 flex-grow">

      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-gray-900 text-gray-400 flex flex-col justify-between p-6 md:sticky md:top-0 md:h-screen flex-shrink-0">
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-2xl font-black tracking-tight text-white">
              Food<span className="text-brand-500">Dash</span>
            </Link>
            <span className="text-[10px] bg-emerald-500/10 text-emerald-400 font-extrabold uppercase px-2 py-0.5 rounded border border-emerald-500/20">Livreur</span>
          </div>
          <nav className="space-y-1 text-sm font-semibold">
            <a href="#" className="flex items-center space-x-3 px-4 py-3 bg-brand-500 text-white rounded-xl shadow-md shadow-brand-500/10">
              <span>🛵</span><span>Livraisons disponibles</span>
            </a>
            <a href="#active-delivery" className="flex items-center space-x-3 px-4 py-3 hover:bg-gray-800 hover:text-white rounded-xl transition-all">
              <span>📦</span><span>En cours</span>
            </a>
          </nav>
        </div>
        <div className="space-y-4 pt-6 border-t border-gray-800 mt-6 md:mt-0">
          <div className="bg-gray-800/50 p-4 rounded-2xl border border-gray-800 space-y-1 text-xs">
            <p className="text-gray-500 font-medium">Connecté en tant que</p>
            <p className="text-white font-extrabold text-sm truncate">{user?.name}</p>
          </div>
          <a href="#" onClick={handleLogout} className="flex items-center space-x-3 px-4 py-3 hover:bg-red-950 hover:text-red-400 rounded-xl text-xs font-bold transition-all">
            <span>🚪</span><span>Se déconnecter</span>
          </a>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-grow p-6 sm:p-10 space-y-8 max-w-7xl mx-auto w-full">

        <header className="pb-6 border-b border-gray-100 dark:border-slate-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">{user?.name || 'Dashboard Livreur'}</h1>
            <p className="text-sm text-gray-400 mt-0.5">Statut de livraison &amp; Opportunités — mise à jour toutes les 10s</p>
          </div>
          <div className="flex items-center gap-2 bg-emerald-50 dark:bg-slate-800 text-emerald-800 border border-emerald-100 px-4 py-2 rounded-2xl text-xs font-bold">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>En service</span>
          </div>
        </header>

        {actionError && (
          <div className="bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 text-red-700 text-sm font-semibold rounded-2xl px-4 py-3">
            ⚠️ {actionError}
          </div>
        )}

        {/* Stats */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-sm p-6 space-y-2 hover:shadow-md transition-shadow">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Livraisons aujourd'hui</span>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-black text-gray-900">{statsCount}</span>
              <span className="text-xs font-semibold text-emerald-500">+2 par rapport à hier</span>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-sm p-6 space-y-2 hover:shadow-md transition-shadow">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Gains cumulés</span>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-black text-gray-900">{statsEarnings.toFixed(3)} TND</span>
              <span className="text-xs font-semibold text-emerald-500">Pourboires inclus</span>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-sm p-6 space-y-2 hover:shadow-md transition-shadow">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Note Moyenne</span>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-black text-gray-900">⭐ 4.8</span>
              <span className="text-xs font-semibold text-gray-400">150 avis</span>
            </div>
          </div>
        </section>

        {/* Available + Active split */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

          {/* Available deliveries */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="font-extrabold text-lg text-gray-900 tracking-tight flex items-center gap-2">
              <span>⚡</span> Livraisons disponibles
              {available.length > 0 && (
                <span className="bg-brand-100 text-brand-600 text-xs font-bold px-2.5 py-1 rounded-full">{available.length}</span>
              )}
            </h2>

            {loadingAvail ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[1,2].map((n) => (
                  <div key={n} className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-sm p-6 animate-pulse space-y-4">
                    <div className="h-4 bg-gray-100 dark:bg-slate-800 rounded w-1/2" />
                    <div className="h-16 bg-gray-100 dark:bg-slate-800 rounded-2xl" />
                    <div className="h-10 bg-gray-100 dark:bg-slate-800 rounded-xl" />
                  </div>
                ))}
              </div>
            ) : available.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-sm p-8 text-center text-gray-400">
                <span className="text-4xl">🏍</span>
                <p className="mt-3 font-semibold text-gray-600">Aucune livraison disponible pour l'instant.</p>
                <p className="text-xs mt-1">Les commandes prêtes apparaissent ici automatiquement.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {available.map((order) => (
                  <div key={order.id} className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-sm p-6 space-y-4 hover:shadow-md hover:-translate-y-0.5 transition-all">
                    <div className="flex justify-between items-start">
                      <span className="inline-flex px-2.5 py-1 rounded-lg text-xs font-black bg-brand-50 dark:bg-slate-800 text-brand-600">
                        Gain estimé: 4.500 TND
                      </span>
                      <span className="text-xs font-semibold text-gray-400">📦 Prête</span>
                    </div>

                    <div className="space-y-3 relative pl-4 border-l-2 border-dashed border-gray-200 text-xs">
                      <div className="relative">
                        <div className="absolute -left-[21px] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gray-900"></div>
                        <p className="font-extrabold text-gray-800">{order.restaurant?.name || 'Restaurant'}</p>
                        <p className="text-gray-400 mt-0.5">{order.restaurant?.description?.slice(0, 50) || 'Adresse du restaurant'}</p>
                      </div>
                      <div className="relative">
                        <div className="absolute -left-[21px] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-brand-500"></div>
                        <p className="font-extrabold text-gray-800">Client: {order.user?.name || '—'}</p>
                        {order.user?.phone && (
                          <p className="text-brand-600 font-bold mt-0.5">📞 {order.user.phone}</p>
                        )}
                        <p className="text-gray-400 mt-0.5 truncate max-w-[190px]">{order.adresse}</p>
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-xs text-gray-500 pt-3 border-t border-gray-50 dark:border-slate-700">
                      <span>{(order.items || []).length} article(s)</span>
                      <span className="flex items-center gap-2">
                        {order.distance_km != null && (
                          <span className="text-brand-500 font-bold">📍 {order.distance_km} km</span>
                        )}
                        <span>Commande #{order.id}</span>
                      </span>
                    </div>

                    <button
                      onClick={() => handleAccept(order)}
                      disabled={!!activeDelivery}
                      className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-xl shadow-md transition-colors text-xs"
                    >
                      {activeDelivery ? 'Vous avez déjà une course' : 'Accepter la course'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Active delivery */}
          <div className="space-y-6" id="active-delivery">
            <h2 className="font-extrabold text-lg text-gray-900 tracking-tight">Ma livraison en cours</h2>

            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-sm p-6">
              {activeDelivery ? (
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-slate-700">
                    <span className="text-xs font-bold text-brand-500 uppercase tracking-widest">Commande #{activeDelivery.id}</span>
                    <span className="bg-purple-100 dark:bg-slate-800 text-purple-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">En cours</span>
                  </div>

                  <div className="space-y-5 relative pl-4 border-l-2 border-dashed border-gray-200 text-xs">
                    <div className="relative">
                      <div className="absolute -left-[21px] top-3 w-2 h-2 rounded-full bg-gray-900"></div>
                      <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Étape 1 : Récupération</span>
                      <h4 className="font-extrabold text-gray-900 text-sm mt-0.5">{activeDelivery.restaurant?.name}</h4>
                      <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="inline-block mt-1 text-brand-500 font-bold hover:underline">
                        Ouvrir l'itinéraire ↗
                      </a>
                    </div>
                    <div className="relative space-y-1">
                      <div className="absolute -left-[21px] top-3 w-2 h-2 rounded-full bg-brand-500"></div>
                      <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Étape 2 : Domicile client</span>
                      <h4 className="font-extrabold text-gray-900 text-sm mt-0.5">{activeDelivery.user?.name}</h4>
                      {activeDelivery.user?.phone && (
                        <p className="text-brand-600 font-bold text-sm bg-brand-50 dark:bg-slate-800 inline-block px-2.5 py-1 rounded-lg">
                          📞 {activeDelivery.user.phone}
                        </p>
                      )}
                      <p className="text-gray-500 font-medium whitespace-pre-wrap">{activeDelivery.adresse}</p>
                    </div>
                  </div>

                  <div className="bg-amber-50 dark:bg-slate-800 border border-amber-100 rounded-2xl p-4 text-xs space-y-1 text-amber-800">
                    <p className="font-bold">💵 Montant à percevoir :</p>
                    <p className="text-lg font-black">{parseFloat(activeDelivery.total).toFixed(3)} TND</p>
                  </div>

                  <button
                    onClick={handleComplete}
                    className="w-full py-4 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl shadow-lg shadow-brand-500/20 active:scale-95 transition-all text-sm"
                  >
                    ✅ Marquer comme livré
                  </button>

                  {/* GPS broadcast status */}
                  <div className={`flex items-center gap-2 text-xs font-semibold rounded-xl px-3 py-2 ${
                    gpsStatus === 'active' || gpsStatus === 'simulated' ? 'bg-emerald-50 text-emerald-700' :
                    gpsStatus === 'denied' ? 'bg-red-50 text-red-600' :
                    'bg-gray-50 text-gray-500'
                  }`}>
                    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${
                      gpsStatus === 'active' || gpsStatus === 'simulated' ? 'bg-emerald-500 animate-ping' :
                      gpsStatus === 'denied' ? 'bg-red-500' : 'bg-gray-400'
                    }`} />
                    {gpsStatus === 'active' && 'GPS actif — position réelle partagée avec le client'}
                    {gpsStatus === 'simulated' && 'GPS simulé — simulation de trajet partagée avec le client'}
                    {gpsStatus === 'denied' && 'GPS refusé — activez la localisation'}
                    {gpsStatus === 'idle'   && 'GPS inactif'}
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 space-y-4">
                  <span className="text-5xl block">📦</span>
                  <p className="text-sm font-semibold text-gray-400 max-w-xs mx-auto">
                    Aucune course en cours. Acceptez une livraison disponible pour démarrer.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
