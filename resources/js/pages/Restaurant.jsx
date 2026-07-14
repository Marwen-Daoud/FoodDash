import React, { useContext, useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import api from '../api/axios';
import { platImageUrl, platImageOnError } from '../utils/images';

export default function Restaurant() {
  const { id } = useParams();
  const { cart, addToCart, clearCart } = useContext(AppContext);
  const navigate = useNavigate();

  const [restaurant, setRestaurant] = useState(null);
  const [menus, setMenus]           = useState([]);
  const [allRestaurants, setAllRestaurants] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');

    // Fetch restaurant detail + its menus + all restaurants for the switcher
    Promise.all([
      api.get(`/restaurants/${id}`),
      api.get('/restaurants'),
    ])
      .then(([restoRes, allRes]) => {
        setRestaurant(restoRes.data);
        setMenus(restoRes.data.menus || []);
        setAllRestaurants(allRes.data);
      })
      .catch(() => setError('Restaurant introuvable ou erreur serveur.'))
      .finally(() => setLoading(false));
  }, [id]);

  const totalQty   = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleAdd = (menuItem) => {
    addToCart({
      menu_id: menuItem.id,
      restaurant_id: restaurant.id,
      name: menuItem.name,
      price: parseFloat(menuItem.price),
    });
    // Animate cart badge
    const badge = document.getElementById('cart-badge');
    if (badge) {
      badge.classList.add('scale-125', 'bg-emerald-500');
      setTimeout(() => badge.classList.remove('scale-125', 'bg-emerald-500'), 300);
    }
  };

  if (loading) {
    return (
      <main className="flex-grow pb-28">
        <div className="h-64 sm:h-80 bg-gray-200 dark:bg-slate-700 animate-pulse" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {[1,2,3,4,5,6].map((n) => (
              <div key={n} className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-sm overflow-hidden animate-pulse">
                <div className="h-48 bg-gray-100 dark:bg-slate-800" />
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-gray-100 dark:bg-slate-800 rounded w-3/4" />
                  <div className="h-3 bg-gray-100 dark:bg-slate-800 rounded w-full" />
                  <div className="h-10 bg-gray-100 dark:bg-slate-800 rounded-xl mt-2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex-grow flex items-center justify-center p-8">
        <div className="text-center">
          <span className="text-5xl">🍽</span>
          <p className="mt-4 font-bold text-xl text-gray-800">{error}</p>
          <Link to="/" className="mt-6 inline-block px-6 py-3 bg-brand-500 text-white font-bold rounded-xl">Retour à l'accueil</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-grow pb-28">

      {/* Cover Banner */}
      <section className="relative h-64 sm:h-80 md:h-96 bg-gray-900 overflow-hidden">
        <img
          src={restaurant.cover_image || restaurant.image}
          alt={`${restaurant.name} bannière`}
          className="w-full h-full object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

        <button
          onClick={() => navigate(-1)}
          className="absolute top-5 left-5 bg-black/30 backdrop-blur text-white text-xs font-bold px-4 py-2 rounded-xl border border-white/10 hover:bg-black/50 transition-all flex items-center gap-2"
        >
          ← Retour
        </button>

        <div className="absolute bottom-0 inset-x-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="text-white space-y-3">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-brand-500 text-white shadow-lg">
                {restaurant.type}
              </span>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight">{restaurant.name}</h1>
              <p className="text-sm sm:text-base text-gray-300 flex flex-wrap items-center gap-3">
                <span className="text-yellow-400 font-bold">⭐ {restaurant.reviews_avg_rating ? Number(restaurant.reviews_avg_rating).toFixed(1) : restaurant.rating}</span>
                <span className="text-gray-300">({restaurant.reviews_count ?? 0} avis)</span>
                <span className="text-gray-600">•</span>
                <span>⏱ {restaurant.delivery_time}</span>
                <span className="text-gray-600">•</span>
                <span>🛵 Livraison : {parseFloat(restaurant.delivery_fee).toFixed(3)} TND</span>
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-5 py-3 rounded-2xl text-sm font-semibold self-start md:self-auto">
              <p className="text-gray-300 text-xs">Horaires d'ouverture</p>
              <p className="text-lg font-bold">{restaurant.opening_hours}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Restaurant quick-switch */}
      {allRestaurants.length > 0 && (
        <div className="bg-white dark:bg-slate-900 border-b dark:border-b border-gray-100 dark:border-slate-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex gap-3 overflow-x-auto scrollbar-none">
            {allRestaurants.map((r) => (
              <Link
                key={r.id}
                to={`/restaurant/${r.id}`}
                className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                  r.id === restaurant.id
                    ? 'bg-brand-500 text-white border-brand-500 shadow-md'
                    : 'bg-gray-50 dark:bg-slate-800 text-gray-600 border-gray-200 hover:border-brand-400 hover:text-brand-500'
                }`}
              >
                <img src={r.image} alt={r.name} className="w-6 h-6 rounded-lg object-cover" />
                {r.name}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Menu Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-extrabold text-gray-900 mb-2 flex items-center gap-2">
          <span>🍽</span> Notre Menu
        </h2>
        <p className="text-sm text-gray-400 mb-8">
          {menus.length} plats disponibles — livraison en {restaurant.delivery_time}
        </p>

        {menus.length === 0 ? (
          <div className="text-center py-12 text-gray-400 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-700 rounded-3xl shadow-sm">
            <span className="text-4xl">🍽</span>
            <p className="font-bold text-lg text-gray-800 mt-3">Menu en cours de mise à jour</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {menus.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="relative h-48 bg-gray-100 overflow-hidden">
                  <img
                    src={platImageUrl(item, 400)}
                    alt={item.name}
                    data-plat-name={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={platImageOnError}
                  />
                  <div className="absolute top-3 right-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur text-brand-500 font-black text-sm px-3 py-1 rounded-xl shadow">
                    {parseFloat(item.price).toFixed(3)} TND
                  </div>
                  {item.category && (
                    <span className="absolute top-3 left-3 bg-gray-900/60 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                      {item.category}
                    </span>
                  )}
                </div>

                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="font-extrabold text-gray-900 text-base mb-1">{item.name}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed mb-5">{item.description}</p>
                  </div>
                  <button
                    onClick={() => handleAdd(item)}
                    className="w-full flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-bold py-3 rounded-xl shadow-md shadow-brand-500/20 active:scale-95 transition-all duration-150 text-sm"
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                    Ajouter au panier
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Reviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-sm p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h3 className="text-xl font-extrabold text-gray-900">Avis des clients</h3>
              <p className="text-sm text-gray-500 mt-2">
                {restaurant.reviews_count ?? 0} avis reçus par les utilisateurs.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 text-brand-600 text-sm font-bold">
              <span className="text-yellow-500">⭐</span>
              Moyenne : {restaurant.reviews_avg_rating ? Number(restaurant.reviews_avg_rating).toFixed(1) : restaurant.rating}
            </div>
          </div>

          {restaurant.reviews && restaurant.reviews.length > 0 ? (
            <div className="space-y-4">
              {restaurant.reviews.map((review) => (
                <div key={review.id} className="bg-gray-50 dark:bg-slate-800 rounded-3xl border border-gray-100 dark:border-slate-700 p-5">
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <div>
                      <p className="font-bold text-gray-900">{review.user?.name || 'Client'}</p>
                      <p className="text-xs text-gray-400">{new Date(review.created_at).toLocaleDateString('fr-FR')}</p>
                    </div>
                    <div className="inline-flex items-center gap-1 text-sm font-bold text-yellow-500">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <span key={idx} className={idx < review.rating ? 'opacity-100' : 'opacity-30'}>★</span>
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-gray-700">{review.comment || 'Aucun commentaire fourni.'}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-400 border border-dashed border-gray-200 dark:border-slate-700 rounded-3xl">
              <p className="text-lg font-bold">Aucun avis pour le moment.</p>
              <p className="text-sm mt-2">Soyez le premier à noter ce restaurant après une commande livrée.</p>
            </div>
          )}
        </div>
      </section>

      {/* Sticky Mini Cart */}
      <div className={`fixed bottom-0 inset-x-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t dark:border-t border-gray-200 dark:border-slate-700 shadow-[0_-8px_30px_rgba(0,0,0,0.07)] py-4 px-6 z-40 transition-transform duration-300 ${totalQty > 0 ? 'translate-y-0' : 'translate-y-full'}`}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-brand-100 text-brand-500 rounded-2xl">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900">
                {totalQty} article{totalQty > 1 ? 's' : ''} sélectionné{totalQty > 1 ? 's' : ''}
              </p>
              <p className="text-xs text-gray-400">
                Total : <span className="text-brand-500 font-extrabold">{totalPrice.toFixed(3)}</span> TND (hors livraison)
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button onClick={clearCart} className="text-xs text-gray-400 hover:text-red-500 px-3 py-2 transition-colors">
              Vider
            </button>
            <Link
              to="/panier"
              className="flex-grow sm:flex-grow-0 text-center px-8 py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl shadow-lg shadow-brand-500/20 active:scale-95 transition-all duration-150 text-sm"
            >
              Voir mon panier
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
