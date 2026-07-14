import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import api from '../api/axios';

const GMAPS_KEY = import.meta.env.VITE_GMAPS_KEY || 'AIzaSyAxd6a6nPWyUdVCp3qKKTjN3-oo3G3sSY4';

const STATUS_MAP = {
  en_attente:     'En attente',
  acceptee:       'Acceptée',
  en_preparation: 'En préparation',
  prete:          'Prête',
  en_livraison:   'En livraison',
  livree:         'Livrée',
};

const statusSteps = [
  { key: 'en_attente',     label: 'En attente',     icon: '⏳', text: 'Commande transmise' },
  { key: 'acceptee',       label: 'Acceptée',       icon: '✔',  text: 'Restaurant a accepté' },
  { key: 'en_preparation', label: 'En préparation', icon: '🍳', text: 'Chef prépare les plats' },
  { key: 'prete',          label: 'Prête',          icon: '📦', text: 'Emballée et prête' },
  { key: 'en_livraison',   label: 'En livraison',   icon: '🛵', text: 'En cours d\'acheminement' },
  { key: 'livree',         label: 'Livrée',         icon: '🎉', text: 'Bon appétit !' },
];

const statusMessages = {
  en_attente:     'En attente de validation par le restaurant...',
  acceptee:       'Le restaurant a validé votre commande !',
  en_preparation: 'Votre repas mijote en cuisine !',
  prete:          'Le livreur récupère vos plats !',
  en_livraison:   'Votre commande est en route !',
  livree:         'Commande livrée avec succès ! Bon appétit 🎉',
};

// Load Google Maps script once
function loadGoogleMaps(apiKey) {
  return new Promise((resolve, reject) => {
    if (window.google?.maps) { resolve(); return; }
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=geometry`;
    script.async = true;
    script.onload = resolve;
    script.onerror = () => reject(new Error('Impossible de charger Google Maps'));
    document.head.appendChild(script);
  });
}

export default function Suivi() {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('id');

  const [order, setOrder]     = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');
  const [clientPos, setClientPos] = useState(null); // { lat, lng }
  const [mapError, setMapError] = useState('');

  // Google Maps refs
  const mapRef        = useRef(null); // DOM element
  const googleMap     = useRef(null); // google.maps.Map instance
  const livreurMarker = useRef(null);
  const clientMarker  = useRef(null);
  const restaurantMarker = useRef(null);
  const routeLine     = useRef(null);
  const mapsLoaded    = useRef(false);

  // ── Fetch order ────────────────────────────────────────────────────────────
  const fetchOrder = useCallback(() => {
    if (!orderId) { setLoading(false); setError('Aucun identifiant de commande.'); return; }
    api.get(`/commandes/${orderId}`)
      .then(({ data }) => { setOrder(data); setError(''); })
      .catch((err) => setError(err.response?.status === 403 ? 'Accès non autorisé.' : 'Commande introuvable.'))
      .finally(() => setLoading(false));
  }, [orderId]);

  useEffect(() => { fetchOrder(); }, [fetchOrder]);

  // Poll every 10s until delivered
  useEffect(() => {
    if (order?.statut === 'livree') return;
    const t = setInterval(fetchOrder, 10000);
    return () => clearInterval(t);
  }, [fetchOrder, order?.statut]);

  // ── Get client's own GPS position ──────────────────────────────────────────
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setClientPos({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => {
          // Default to Tunis centre if denied
          setClientPos({ lat: 36.8065, lng: 10.1815 });
        }
      );
    } else {
      // Default to Tunis centre if not supported (HTTP context)
      setClientPos({ lat: 36.8065, lng: 10.1815 });
    }
  }, []);

  // ── Initialize Google Map ──────────────────────────────────────────────────
  useEffect(() => {
    if (mapsLoaded.current) return;
    if (!GMAPS_KEY || GMAPS_KEY === 'YOUR_API_KEY') {
      setMapError('Clé API Google Maps manquante. Configurez VITE_GMAPS_KEY dans .env.');
      return;
    }

    loadGoogleMaps(GMAPS_KEY)
      .then(() => {
        if (!mapRef.current) return;
        mapsLoaded.current = true;
        setMapError('');

        const center = clientPos || { lat: 36.8065, lng: 10.1815 };

        googleMap.current = new window.google.maps.Map(mapRef.current, {
          center,
          zoom: 13,
          disableDefaultUI: false,
          styles: [
            { featureType: 'poi', elementType: 'labels', stylers: [{ visibility: 'off' }] },
            { featureType: 'transit', stylers: [{ visibility: 'off' }] },
          ],
        });

        // Client marker (home 🏠)
        clientMarker.current = new window.google.maps.Marker({
          position: center,
          map: googleMap.current,
          title: 'Votre position',
          icon: {
            url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
              <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="16" fill="#f97316" stroke="white" stroke-width="3"/>
                <text x="18" y="23" text-anchor="middle" font-size="16">🏠</text>
              </svg>`),
            scaledSize: new window.google.maps.Size(36, 36),
            anchor: new window.google.maps.Point(18, 18),
          },
        });

        new window.google.maps.InfoWindow({ content: '<b>Votre adresse</b>' })
          .open(googleMap.current, clientMarker.current);
      })
      .catch((err) => {
        setMapError(err.message || 'Erreur lors du chargement de la carte.');
      });
  }, [clientPos]);  // re-run when clientPos is available

  // ── Update map when order/livreur position changes ─────────────────────────
  useEffect(() => {
    if (!googleMap.current || !order) return;

    const hasDriverGPS = order.livreur_lat && order.livreur_lng;
    const inDelivery   = order.statut === 'en_livraison' || order.statut === 'livree';

    // Update client marker if we got GPS
    if (clientPos && clientMarker.current) {
      clientMarker.current.setPosition(clientPos);
    }

    // Livreur marker
    if (hasDriverGPS && inDelivery) {
      const driverPos = { lat: order.livreur_lat, lng: order.livreur_lng };

      if (!livreurMarker.current) {
        livreurMarker.current = new window.google.maps.Marker({
          position: driverPos,
          map: googleMap.current,
          title: order.livreur?.name || 'Livreur',
          icon: {
            url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
                <circle cx="20" cy="20" r="18" fill="#16a34a" stroke="white" stroke-width="3"/>
                <text x="20" y="26" text-anchor="middle" font-size="18">🛵</text>
              </svg>`),
            scaledSize: new window.google.maps.Size(40, 40),
            anchor: new window.google.maps.Point(20, 20),
          },
          animation: window.google.maps.Animation.BOUNCE,
        });

        new window.google.maps.InfoWindow({
          content: `<b>${order.livreur?.name || 'Livreur'}</b><br/>En route vers vous`,
        }).open(googleMap.current, livreurMarker.current);

      } else {
        // Smooth move
        livreurMarker.current.setPosition(driverPos);
      }

      // Draw route line
      if (clientPos) {
        if (routeLine.current) routeLine.current.setMap(null);
        routeLine.current = new window.google.maps.Polyline({
          path: [driverPos, clientPos],
          geodesic: true,
          strokeColor: '#f97316',
          strokeOpacity: 0.9,
          strokeWeight: 4,
          icons: [{
            icon: { path: window.google.maps.SymbolPath.FORWARD_CLOSED_ARROW, scale: 3 },
            offset: '100%',
          }],
          map: googleMap.current,
        });
      }

      // Fit map to show both markers
      if (clientPos) {
        const bounds = new window.google.maps.LatLngBounds();
        bounds.extend(driverPos);
        bounds.extend(clientPos);
        googleMap.current.fitBounds(bounds, { padding: 80 });
      }
    }

    // If order is done, stop bounce
    if (order.statut === 'livree' && livreurMarker.current) {
      livreurMarker.current.setAnimation(null);
    }
  }, [order, clientPos]);

  // ── Render ─────────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <main className="flex-grow flex items-center justify-center p-8">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-brand-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-gray-500 font-semibold">Chargement du suivi...</p>
        </div>
      </main>
    );
  }

  if (error || !order) {
    return (
      <main className="flex-grow flex items-center justify-center p-8">
        <div className="text-center py-12 text-gray-500 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-700 rounded-3xl shadow-sm max-w-md w-full">
          <span className="text-5xl">📦</span>
          <p className="font-bold text-lg text-gray-800 mt-4">{error || 'Commande introuvable'}</p>
          <Link to="/" className="mt-6 inline-flex px-6 py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl text-sm shadow-md transition-colors">
            Retour à l'accueil
          </Link>
        </div>
      </main>
    );
  }

  const currentIdx     = statusSteps.findIndex(s => s.key === order.statut);
  const progressPct    = currentIdx >= 0 ? (currentIdx / (statusSteps.length - 1)) * 100 : 0;
  const driverName     = order.livreur?.name || 'Livreur';
  const showDriver     = ['prete', 'en_livraison', 'livree'].includes(order.statut);
  const hasDriverGPS   = order.livreur_lat && order.livreur_lng;

  return (
    <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-10">

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs font-bold text-brand-500 uppercase tracking-widest">Suivi de commande</span>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mt-1">Commande #{order.id}</h1>
          <p className="text-sm text-gray-400 mt-1">
            Statut : <strong className="text-gray-700">{STATUS_MAP[order.statut] || order.statut}</strong>
            {order.restaurant && <span className="ml-2">— {order.restaurant.name}</span>}
          </p>
        </div>
        <div className="bg-emerald-50 dark:bg-slate-800 text-emerald-800 border border-emerald-100 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold flex items-center gap-2">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
          {statusMessages[order.statut] || STATUS_MAP[order.statut]}
        </div>
      </div>

      {/* Progress stepper */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-sm p-6 sm:p-8">
        <div className="hidden lg:flex items-center justify-between relative">
          <div className="absolute left-8 right-8 top-1/2 h-1 bg-gray-100 dark:bg-slate-800 -translate-y-1/2 -z-10" />
          <div className="absolute left-8 top-1/2 h-1 bg-brand-500 -translate-y-1/2 -z-10 transition-all duration-700"
            style={{ width: `calc(${progressPct}% - 16px)` }} />
          {statusSteps.map((step, idx) => {
            const done   = idx < currentIdx;
            const active = idx === currentIdx;
            return (
              <div key={step.key} className="flex flex-col items-center space-y-2 bg-white dark:bg-slate-900 px-2">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shadow-md transition-all duration-300 ${
                  active ? 'bg-brand-500 text-white scale-110 animate-bounce' : done ? 'bg-brand-500 text-white' : 'bg-gray-100 dark:bg-slate-800 text-gray-400'
                }`}>
                  {done ? '✔' : active ? step.icon : idx + 1}
                </div>
                <span className={`text-xs font-bold ${active ? 'text-brand-500' : 'text-gray-800'}`}>{step.label}</span>
              </div>
            );
          })}
        </div>
        {/* Mobile timeline */}
        <div className="lg:hidden space-y-5">
          {statusSteps.map((step, idx) => {
            const done   = idx < currentIdx;
            const active = idx === currentIdx;
            return (
              <div key={step.key} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shadow-md ${
                    active ? 'bg-brand-500 text-white animate-pulse' : done ? 'bg-brand-500 text-white' : 'bg-gray-100 dark:bg-slate-800 text-gray-400'
                  }`}>
                    {done ? '✔' : active ? step.icon : idx + 1}
                  </div>
                  {idx < statusSteps.length - 1 && <div className={`w-0.5 h-10 ${done ? 'bg-brand-500' : 'bg-gray-200 dark:bg-slate-700'}`} />}
                </div>
                <div className="pt-0.5">
                  <p className={`text-sm font-bold ${active ? 'text-brand-500' : idx > currentIdx ? 'text-gray-400' : 'text-gray-800'}`}>{step.label}</p>
                  <p className="text-xs text-gray-400">{step.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Map + details grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

        {/* Left: map */}
        <div className="lg:col-span-2 space-y-6">

          {/* ETA card */}
          <div className="bg-gradient-to-br from-brand-500 to-brand-600 text-white rounded-3xl p-6 shadow-xl shadow-brand-500/20 relative overflow-hidden">
            <div className="absolute right-0 top-0 text-white/10 text-9xl font-black -translate-y-8 translate-x-8 select-none">
              {order.statut === 'livree' ? '✔' : '15'}
            </div>
            <div className="relative space-y-2">
              <span className="text-xs uppercase tracking-widest text-brand-100 font-bold bg-white/10 px-3 py-1 rounded-full">
                {order.statut === 'livree' ? 'Terminé' : 'Temps estimé'}
              </span>
              <h2 className="text-3xl font-extrabold">
                {order.statut === 'livree' ? 'Commande Livrée 🎉' : 'Livraison dans ~15 min'}
              </h2>
              <p className="text-sm text-brand-100">{statusMessages[order.statut]}</p>
            </div>
          </div>

          {/* Google Map */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-sm overflow-hidden relative">
            {mapError && (
              <div className="absolute inset-0 z-10 flex items-center justify-center bg-gray-50 dark:bg-slate-800 p-6">
                <div className="text-center max-w-md">
                  <span className="text-4xl">🗺️</span>
                  <p className="font-bold text-gray-700 mt-3 mb-1">{mapError}</p>
                  <p className="text-xs text-gray-400">Vérifiez la console du navigateur pour plus de détails.</p>
                </div>
              </div>
            )}
            <div ref={mapRef} style={{ height: '420px', width: '100%' }} />

            {/* GPS status overlay */}
            <div className="absolute bottom-4 left-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur border border-gray-100 dark:border-slate-700 py-2 px-4 rounded-xl shadow-md flex items-center gap-2 text-xs font-bold text-gray-800">
              {hasDriverGPS && order.statut === 'en_livraison' ? (
                <>
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                  Position GPS livreur en direct
                </>
              ) : (
                <>
                  <span className="h-2 w-2 rounded-full bg-brand-500 animate-ping" />
                  Votre position
                </>
              )}
            </div>

            {/* Legend */}
            <div className="absolute top-4 right-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur border border-gray-100 dark:border-slate-700 py-2 px-3 rounded-xl shadow-md space-y-1 text-xs font-semibold text-gray-700">
              <div className="flex items-center gap-2"><span>🏠</span> Votre position</div>
              {showDriver && <div className="flex items-center gap-2"><span>🛵</span> {driverName}</div>}
            </div>
          </div>
        </div>

        {/* Right: driver + order details */}
        <div className="space-y-6">

          {/* Driver card */}
          {showDriver ? (
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-sm p-6 space-y-5">
              <h2 className="font-extrabold text-xs text-gray-400 uppercase tracking-widest">Livreur assigné</h2>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center text-3xl flex-shrink-0">🛵</div>
                <div>
                  <p className="font-extrabold text-gray-900">{driverName}</p>
                  <p className="text-xs text-yellow-500 font-bold mt-0.5">⭐ 4.8 <span className="text-gray-400 font-normal">(43 livraisons)</span></p>
                  {hasDriverGPS && (
                    <p className="text-xs text-emerald-600 font-bold mt-1 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping inline-block" />
                      GPS actif
                    </p>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
                <a href="tel:+21698000000"
                  className="flex-grow text-center py-3 bg-brand-50 hover:bg-brand-100 text-brand-600 font-bold rounded-xl text-xs transition-colors"
                >
                  📞 Appeler
                </a>
                <button className="bg-gray-50 dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-800 px-4 py-3 rounded-xl text-gray-500 text-xs font-bold transition-colors">
                  💬 Message
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-sm p-6 text-center py-8">
              <span className="text-4xl">🛵</span>
              <p className="font-extrabold text-sm text-gray-700 uppercase tracking-widest mt-3">Recherche livreur</p>
              <p className="text-xs text-gray-400 mt-2">Un livreur sera affecté dès que le restaurant prépare vos plats.</p>
            </div>
          )}

          {/* Order items */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-sm p-6 space-y-5">
            <h2 className="font-extrabold text-xs text-gray-400 uppercase tracking-widest">Détails de la commande</h2>
            <div className="space-y-3 text-sm font-medium">
              {(order.items || []).map((item, idx) => (
                <div key={idx} className="flex justify-between items-baseline">
                  <span className="truncate pr-4 text-gray-700"><span className="text-gray-400">{item.quantity}x</span> {item.name}</span>
                  <span className="flex-shrink-0 text-gray-900">{(parseFloat(item.price) * item.quantity).toFixed(3)} TND</span>
                </div>
              ))}
              <hr className="border-gray-100 dark:border-slate-700" />
              <div className="flex justify-between text-xs text-gray-400">
                <span>Adresse</span>
                <span className="text-right text-gray-700 max-w-[150px] truncate">{order.adresse}</span>
              </div>
              <div className="flex justify-between text-xs text-gray-400">
                <span>Frais livraison</span>
                <span>{parseFloat(order.frais_livraison).toFixed(3)} TND</span>
              </div>
              <div className="flex justify-between text-base font-extrabold pt-1">
                <span>Total</span>
                <span className="text-brand-500">{parseFloat(order.total).toFixed(3)} TND</span>
              </div>
            </div>
          </div>
          {order.statut === 'livree' && !order.review && (
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-sm p-6 space-y-4">
              <h2 className="font-extrabold text-xs text-gray-400 uppercase tracking-widest">Laisser un avis</h2>
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const rating = Number(e.target.rating.value);
                  const comment = e.target.comment.value;
                  await api.post(`/commandes/${order.id}/review`, { rating, comment });
                  fetchOrder();
                }}
              >
                <div className="mb-3">
                  <label className="block text-sm font-medium text-gray-700">Note</label>
                  <div className="flex gap-2">
                    {[1,2,3,4,5].map(n => (
                      <label key={n} className="inline-flex items-center">
                        <input type="radio" name="rating" value={n} required className="mr-1" />
                        {n}
                      </label>
                    ))}
                  </div>
                </div>
                <div className="mb-3">
                  <label className="block text-sm font-medium text-gray-700">Commentaire (optionnel)</label>
                  <textarea name="comment" rows={3} className="w-full border rounded p-2 dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                </div>
                <button type="submit" className="px-4 py-2 bg-brand-500 text-white rounded hover:bg-brand-600">
                  Envoyer
                </button>
              </form>
            </div>
          )}

        </div>
      </div>
    </main>
  );
}
