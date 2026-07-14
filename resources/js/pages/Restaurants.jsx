import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { platImageUrl, platImageOnError } from '../utils/images';

const categories = [
  { label: "Tous",         value: null },
  { label: "Traditionnel", value: "traditionnel", emoji: "🥣" },
  { label: "Pizza",        value: "pizza",        emoji: "🍕" },
  { label: "Sushi",        value: "sushi",        emoji: "🍣" },
  { label: "Burger",       value: "burger",       emoji: "🍔" },
];

export default function Restaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState('');
  const [search, setSearch]           = useState('');
  const [activeCategory, setActiveCategory] = useState(null);
  const [sortBy, setSortBy]           = useState('pertinence');

  useEffect(() => {
    api.get('/restaurants')
      .then(({ data }) => setRestaurants(data))
      .catch(() => setError('Impossible de charger les restaurants.'))
      .finally(() => setLoading(false));
  }, []);

  let filtered = restaurants.filter((r) => {
    const q = search.toLowerCase();
    const matchSearch =
      r.name.toLowerCase().includes(q) ||
      r.type.toLowerCase().includes(q) ||
      (r.tags || []).some((t) => t.toLowerCase().includes(q));
    const matchCat = activeCategory ? r.category === activeCategory : true;
    return matchSearch && matchCat;
  });

  if (sortBy === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  if (sortBy === 'time')   filtered = [...filtered].sort((a, b) => parseInt(a.delivery_time) - parseInt(b.delivery_time));

  return (
    <main className="flex-grow bg-gray-50">
      {/* Hero Banner */}
      <section
        className="relative h-56 sm:h-72 flex items-center justify-center overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #f97316 0%, #ea580c 60%, #c2410c 100%)' }}
      >
        <div className="absolute -top-12 -left-12 w-64 h-64 rounded-full bg-white/5 blur-2xl" />
        <div className="absolute -bottom-16 -right-8 w-72 h-72 rounded-full bg-black/10 blur-3xl" />

        <div className="relative text-center px-4 space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-orange-100 bg-white/10 px-4 py-1.5 rounded-full">
            🍽 FoodDash Tunisie
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight drop-shadow-md">
            Tous les Restaurants
          </h1>
          <p className="text-orange-100 text-sm sm:text-base max-w-md mx-auto">
            Découvrez les meilleures tables tunisiennes, triées sur le volet pour vous.
          </p>
          <div className="flex items-center bg-white rounded-2xl shadow-xl overflow-hidden max-w-md mx-auto mt-2 dark:bg-slate-900">
            <svg className="ml-4 h-5 w-5 text-gray-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher un restaurant ou un plat…"
              className="w-full px-3 py-3 text-sm text-gray-700 bg-transparent focus:outline-none placeholder-gray-400 dark:text-white"
            />
          </div>
        </div>
      </section>

      {/* Filters bar */}
      <div className="sticky top-16 sm:top-20 z-30 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm dark:bg-slate-950/90 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={String(cat.value)}
                onClick={() => setActiveCategory(cat.value)}
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold border transition-all duration-200 ${
                  activeCategory === cat.value
                    ? 'bg-brand-500 text-white border-brand-500 shadow-md shadow-brand-500/20'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-brand-500 hover:text-brand-500 dark:bg-slate-900 dark:text-gray-300 dark:border-slate-700 dark:hover:border-brand-500 dark:hover:text-brand-500'
                }`}
              >
                {cat.emoji && <span>{cat.emoji}</span>}
                {cat.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-gray-400 font-semibold">Trier par :</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-gray-200 rounded-xl px-3 py-1.5 text-gray-700 font-semibold focus:outline-none focus:ring-2 focus:ring-brand-500/20 text-xs dark:bg-slate-900 dark:border-slate-700 dark:text-white"
            >
              <option value="pertinence">Pertinence</option>
              <option value="rating">Mieux notés</option>
              <option value="time">Livraison rapide</option>
            </select>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">

        {/* Loading skeletons */}
        {loading && (
          <div className="space-y-10">
            {[1,2].map((n) => (
              <div key={n} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden animate-pulse">
                <div className="h-56 sm:h-72 bg-gray-100" />
                <div className="p-8 space-y-4">
                  <div className="h-6 bg-gray-100 rounded w-1/3" />
                  <div className="grid grid-cols-3 gap-4">
                    {[1,2,3].map((i) => <div key={i} className="h-20 bg-gray-100 rounded-2xl" />)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {error && (
          <div className="text-center py-24 bg-white rounded-3xl border border-gray-100 shadow-sm">
            <span className="text-5xl">⚠️</span>
            <p className="mt-4 font-bold text-xl text-gray-800">{error}</p>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="text-center py-24 bg-white rounded-3xl border border-gray-100 shadow-sm">
            <span className="text-5xl">🔍</span>
            <p className="mt-4 font-bold text-xl text-gray-800">Aucun restaurant trouvé</p>
            <p className="text-sm text-gray-400 mt-1">Essayez un autre filtre ou mot-clé.</p>
          </div>
        )}

        {!loading && !error && filtered.map((resto) => (
          <div
            key={resto.id}
            className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            {/* Cover */}
            <div className="relative h-56 sm:h-72 overflow-hidden group">
              <img
                src={resto.cover_image || resto.image}
                alt={`${resto.name} couverture`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 text-white space-y-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-brand-500 text-white shadow">
                  {resto.type}
                </span>
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">{resto.name}</h2>
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-gray-300">
                  <span className="text-yellow-400 font-bold">
                    ⭐ {resto.reviews_avg_rating ? Number(resto.reviews_avg_rating).toFixed(1) : resto.rating}
                  </span>
                  <span className="text-gray-300">({resto.reviews_count ?? 0} avis)</span>
                  <span className="text-gray-500">•</span>
                  <span>⏱ {resto.delivery_time}</span>
                  <span className="text-gray-500">•</span>
                  <span>🛵 Livraison : {parseFloat(resto.delivery_fee).toFixed(3)} TND</span>
                  <span className="text-gray-500">•</span>
                  <span>🕐 {resto.opening_hours}</span>
                </div>
              </div>
              <div className="absolute top-4 right-4 flex flex-wrap gap-1.5 justify-end">
                {(resto.tags || []).map((tag) => (
                  <span key={tag} className="text-[10px] font-bold bg-black/30 backdrop-blur text-white px-2.5 py-1 rounded-full border border-white/10">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {resto.reviews && resto.reviews.length > 0 && (
              <div className="px-6 py-4 bg-white border-t border-gray-100">
                <p className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2">Dernier avis</p>
                <p className="text-sm text-gray-700 line-clamp-2">“{resto.reviews[0].comment || 'Avis court sans commentaire'}”</p>
                <p className="mt-2 text-xs text-gray-500">
                  {resto.reviews[0].user?.name || 'Client'} • {resto.reviews[0].rating} ⭐
                </p>
              </div>
            )}

            {/* Menu preview */}
            <RestaurantMenuPreview restaurantId={resto.id} restaurantName={resto.name} deliveryTime={resto.delivery_time} deliveryFee={resto.delivery_fee} />
          </div>
        ))}
      </div>
    </main>
  );
}

/** Fetches and shows a menu preview for a restaurant card */
function RestaurantMenuPreview({ restaurantId, restaurantName, deliveryTime, deliveryFee }) {
  const [menus, setMenus]   = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/restaurants/${restaurantId}/menus`)
      .then(({ data }) => setMenus(data.slice(0, 3)))
      .catch(() => setMenus([]))
      .finally(() => setLoading(false));
  }, [restaurantId]);

  return (
    <div className="p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-3">
        <h3 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
          <span>🍽</span> Notre Menu
          {!loading && (
            <span className="text-xs font-bold text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">
              {menus.length} plats affichés
            </span>
          )}
        </h3>
        <Link
          to={`/restaurant/${restaurantId}`}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs rounded-xl shadow-md shadow-brand-500/20 active:scale-95 transition-all"
        >
          Commander ici →
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[1,2,3].map((i) => <div key={i} className="h-20 bg-gray-100 rounded-2xl animate-pulse" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {menus.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 p-4 bg-gray-50 hover:bg-brand-50 border border-gray-100 hover:border-brand-200 rounded-2xl transition-all duration-200 group/item"
            >
              <div className="flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden bg-gray-200">
                <img
                  src={platImageUrl(item, 80)}
                  alt={item.name}
                  data-plat-name={item.name}
                  className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-300"
                  onError={platImageOnError}
                />
              </div>
              <div className="flex-grow min-w-0">
                <div className="flex items-start justify-between gap-1 mb-1">
                  <h4 className="font-extrabold text-gray-900 text-sm leading-tight">{item.name}</h4>
                  <span className="flex-shrink-0 font-black text-brand-500 text-xs">{parseFloat(item.price).toFixed(3)} TND</span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{item.description}</p>
                <Link
                  to={`/restaurant/${restaurantId}`}
                  className="inline-flex items-center gap-1 mt-2 text-[10px] font-bold text-brand-500 hover:text-brand-600 transition-colors"
                >
                  + Ajouter au panier
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 pt-5 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-gray-400">
          Livraison en <span className="font-bold text-gray-700">{deliveryTime}</span> · Frais : <span className="font-bold text-gray-700">{parseFloat(deliveryFee).toFixed(3)} TND</span>
        </p>
        <Link
          to={`/restaurant/${restaurantId}`}
          className="w-full sm:w-auto text-center px-8 py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl shadow-lg shadow-brand-500/20 active:scale-95 transition-all duration-150 text-sm"
        >
          Voir le menu complet & Commander
        </Link>
      </div>
    </div>
  );
}
