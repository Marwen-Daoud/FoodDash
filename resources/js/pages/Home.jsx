import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const categories = [
  { label: "Pizza",        emoji: "🍕", value: "pizza" },
  { label: "Sushi",        emoji: "🍣", value: "sushi" },
  { label: "Burger",       emoji: "🍔", value: "burger" },
  { label: "Traditionnel", emoji: "🥣", value: "traditionnel" },
  { label: "Salade",       emoji: "🥗", value: "salade" },
  { label: "Dessert",      emoji: "🍰", value: "dessert" },
];

export default function Home() {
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

  const handleCategoryClick = (val, e) => {
    e.preventDefault();
    setActiveCategory((prev) => (prev === val ? null : val));
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    document.getElementById('restaurants-list')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Filter & sort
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
    <main className="flex-grow hero-gradient dark:bg-slate-950">

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 sm:py-24 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 space-y-6 md:pr-4 text-center md:text-left">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-brand-100 text-brand-700 uppercase tracking-wider animate-pulse">
            🚀 Livraison super rapide en Tunisie
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
            Commandez vos <span className="text-brand-500">plats préférés</span> en un instant.
          </h1>
          <p className="text-lg text-gray-500 dark:text-slate-300 max-w-xl mx-auto md:mx-0">
            Les meilleurs restaurants tunisiens livrés chez vous avec une rapidité inégalée.
          </p>

          <form onSubmit={handleSearchSubmit} className="max-w-xl mx-auto md:mx-0">
            <div className="flex flex-col sm:flex-row items-center p-2 rounded-2xl bg-white dark:bg-slate-900 shadow-xl shadow-gray-200/50 dark:shadow-slate-950/40 border border-gray-100 dark:border-slate-800 gap-2">
              <div className="flex items-center w-full px-3 py-2 space-x-2">
                <svg className="h-5 w-5 text-gray-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Entrez votre plat ou restaurant préféré..."
                  className="w-full bg-transparent focus:outline-none text-gray-700 placeholder-gray-400 text-sm dark:text-white"
                />
              </div>
              <button type="submit" className="w-full sm:w-auto px-6 py-3.5 bg-brand-500 hover:bg-brand-600 text-white font-semibold text-sm rounded-xl shadow-lg shadow-brand-500/20 active:scale-95 transition-all duration-150">
                Rechercher
              </button>
            </div>
          </form>

          <div className="flex items-center justify-center md:justify-start gap-6 text-sm text-gray-500 dark:text-slate-400 pt-2">
            <div className="flex items-center gap-1.5"><span className="text-brand-500">✔</span> Sans frais cachés</div>
            <div className="flex items-center gap-1.5"><span className="text-brand-500">✔</span> Service client 24/7</div>
          </div>
        </div>

        <div className="flex-1 w-full max-w-md md:max-w-lg lg:max-w-xl">
          <div className="relative">
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-brand-100 rounded-3xl -z-10 transform rotate-12"></div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-yellow-100 rounded-full -z-10 blur-xl"></div>
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"
              alt="Delicious Food"
              className="w-full h-auto rounded-3xl shadow-2xl object-cover transform hover:scale-[1.01] transition-transform duration-300"
            />
            <div className="absolute -bottom-4 left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center space-x-3 border border-gray-50 hover:scale-105 transition-all duration-200">
              <div className="p-2.5 bg-brand-100 rounded-xl text-brand-500">🍕</div>
              <div>
                <p className="text-xs text-gray-400">Plat le plus commandé</p>
                <p className="font-bold text-gray-800 text-sm">Couscous Royal</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-gray-100">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Explorez par catégories</h2>
          <p className="mt-3 text-gray-500 dark:text-slate-400 text-sm">De quoi avez-vous envie aujourd'hui ?</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <a
              key={cat.value}
              href="#"
              onClick={(e) => handleCategoryClick(cat.value, e)}
              className={`group flex flex-col items-center p-6 rounded-2xl shadow-sm border transition-all duration-300 ${
                activeCategory === cat.value
                  ? 'bg-brand-50 border-brand-500/40 shadow-md -translate-y-1'
                  : 'bg-white border-gray-100 hover:shadow-md hover:-translate-y-1 hover:border-brand-500/20'
              }`}
            >
              <span className="text-4xl mb-3 group-hover:scale-110 transform transition-transform duration-300">{cat.emoji}</span>
              <span className={`font-bold text-gray-800 group-hover:text-brand-500 transition-colors ${activeCategory === cat.value ? 'text-brand-600' : ''}`}>
                {cat.label}
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Restaurants list */}
      <section id="restaurants-list" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-gray-100">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Restaurants Populaires</h2>
            <p className="mt-2 text-gray-500 text-sm">Les meilleures tables de votre région, notées par la communauté.</p>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <span className="text-gray-400">Filtrer par :</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-gray-200 rounded-xl px-3 py-1.5 text-gray-700 font-semibold focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:bg-slate-900 dark:border-slate-700 dark:text-white"
            >
              <option value="pertinence">Pertinence</option>
              <option value="rating">Note (Mieux notés)</option>
              <option value="time">Temps de livraison</option>
            </select>
          </div>
        </div>

        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1,2,3,4].map((n) => (
              <div key={n} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden animate-pulse">
                <div className="aspect-[4/3] bg-gray-100" />
                <div className="p-6 space-y-3">
                  <div className="h-4 bg-gray-100 rounded w-3/4" />
                  <div className="h-3 bg-gray-100 rounded w-1/2" />
                  <div className="h-10 bg-gray-100 rounded-xl mt-4" />
                </div>
              </div>
            ))}
          </div>
        )}

        {error && (
          <div className="text-center py-12 text-gray-400 bg-white border border-gray-100 rounded-3xl shadow-sm">
            <span className="text-4xl">⚠️</span>
            <p className="font-bold text-lg text-gray-800 mt-3">{error}</p>
          </div>
        )}

        {!loading && !error && (
          filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {filtered.map((resto) => (
                <div
                  key={resto.id}
                  className="group bg-white dark:bg-slate-900 rounded-3xl shadow-sm dark:shadow-slate-950/40 border border-gray-100 dark:border-slate-800 hover:shadow-xl dark:hover:shadow-slate-900/50 hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden"
                >
                  <div className="relative overflow-hidden aspect-[4/3] bg-gray-100">
                    <img
                      src={resto.image}
                      alt={resto.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-4 left-4 bg-brand-500 text-white font-bold text-xs px-3 py-1 rounded-full shadow-lg">
                      {resto.type}
                    </span>
                  </div>
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-extrabold text-lg text-gray-900 dark:text-white tracking-tight hover:text-brand-500 transition-colors">
                          <Link to={`/restaurant/${resto.id}`} className="dark:text-white">{resto.name}</Link>
                        </h3>
                        <span className="flex items-center text-sm font-bold text-gray-800 dark:text-white">
                          ⭐ <span className="ml-1">{resto.rating}</span>
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 mb-4">{(resto.tags || []).join(', ')}</p>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-50 text-xs font-semibold text-gray-500">
                      <span>⏱ {resto.delivery_time}</span>
                      <span>Livraison: {parseFloat(resto.delivery_fee).toFixed(3)} TND</span>
                    </div>
                    <div className="mt-6">
                      <Link
                        to={`/restaurant/${resto.id}`}
                        className="block text-center w-full bg-brand-500 hover:bg-brand-600 text-white font-bold py-2.5 px-4 rounded-xl shadow-md shadow-brand-500/10 transition-colors duration-200"
                      >
                        Voir le menu
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-400 bg-white border border-gray-100 rounded-3xl shadow-sm">
              <span className="text-4xl">🔍</span>
              <p className="font-bold text-lg text-gray-800 mt-3">Aucun restaurant trouvé</p>
              <p className="text-sm mt-1">Essayez un autre mot clé ou filtre de catégorie.</p>
            </div>
          )
        )}

        <div className="text-center pt-8">
          <Link
            to="/restaurants"
            className="inline-flex items-center gap-2 px-8 py-3 border-2 border-brand-500 text-brand-500 hover:bg-brand-500 hover:text-white font-bold rounded-2xl transition-all duration-200 text-sm"
          >
            Voir tous les restaurants →
          </Link>
        </div>
      </section>
    </main>
  );
}
