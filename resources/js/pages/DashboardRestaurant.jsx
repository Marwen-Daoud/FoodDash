import React, { useContext, useState, useEffect, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import api from '../api/axios';
import { platImageUrl, platImageOnError } from '../utils/images';
import { restaurantImageUrl, restaurantImageOnError } from '../utils/images';

const STATUS_MAP = {
  en_attente:    'En attente',
  acceptee:      'Acceptée',
  en_preparation: 'En préparation',
  prete:         'Prête',
  en_livraison:  'En livraison',
  livree:        'Livrée',
  refusee:       'Refusée',
};

function StatusBadge({ statut }) {
  const colors = {
    en_attente:    'bg-yellow-100 text-yellow-800',
    acceptee:      'bg-sky-100 text-sky-800',
    en_preparation: 'bg-purple-100 text-purple-800',
    prete:         'bg-indigo-100 text-indigo-800',
    en_livraison:  'bg-blue-100 text-blue-800',
    livree:        'bg-emerald-100 text-emerald-800',
    refusee:       'bg-red-100 text-red-800',
  };
  return (
    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-bold ${colors[statut] || 'bg-gray-100 text-gray-600'}`}>
      {STATUS_MAP[statut] || statut}
    </span>
  );
}

export default function DashboardRestaurant() {
  const { user, logout } = useContext(AppContext);
  const navigate = useNavigate();

  const [orders, setOrders]       = useState([]);
  const [menus, setMenus]         = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [loadingMenus, setLoadingMenus]   = useState(true);
  const [actionError, setActionError] = useState('');

  // Modal state
  const [modalOpen, setModalOpen]     = useState(false);
  const [editItem, setEditItem]       = useState(null); // null = create, object = edit
  const [formName, setFormName]       = useState('');
  const [formPrice, setFormPrice]     = useState('');
  const [formDesc, setFormDesc]       = useState('');
  const [formCategory, setFormCategory] = useState('Plat principal');
  const [formImage, setFormImage]     = useState(null);
  const [formImagePreview, setFormImagePreview] = useState('');
  const [formSaving, setFormSaving]   = useState(false);
  const [formUploading, setFormUploading] = useState(false);

  // Restaurant photo upload
  const [uploadingRestaurantPhoto, setUploadingRestaurantPhoto] = useState(false);

  // Redirect if not restaurant
  useEffect(() => {
    if (user && user.role !== 'restaurant') navigate('/');
    if (!user) navigate('/auth');
  }, [user, navigate]);

  const fetchOrders = useCallback(() => {
    api.get('/mes-commandes')
      .then(({ data }) => setOrders(data))
      .catch(() => {})
      .finally(() => setLoadingOrders(false));
  }, []);

  const fetchMenus = useCallback(() => {
    if (!user?.restaurant?.id) {
      // Try to get restaurant from /auth/me
      setLoadingMenus(false);
      return;
    }
    api.get(`/restaurants/${user.restaurant.id}/menus`)
      .then(({ data }) => setMenus(data))
      .catch(() => {})
      .finally(() => setLoadingMenus(false));
  }, [user]);

  useEffect(() => {
    fetchOrders();
    fetchMenus();
    // Poll orders every 15s
    const interval = setInterval(fetchOrders, 15000);
    return () => clearInterval(interval);
  }, [fetchOrders, fetchMenus]);

  // Also fetch menus via the restaurant endpoint from the user profile
  useEffect(() => {
    api.get('/auth/me')
      .then(({ data }) => {
        // If the API returns restaurant data embedded in user, use that id
        if (data.restaurant) {
          api.get(`/restaurants/${data.restaurant.id}/menus`)
            .then(({ data: menuData }) => {
              setMenus(menuData);
              setLoadingMenus(false);
            })
            .catch(() => setLoadingMenus(false));
        } else {
          setLoadingMenus(false);
        }
      })
      .catch(() => setLoadingMenus(false));
  }, []);

  const handleUpdateStatut = async (orderId, newStatut) => {
    setActionError('');
    try {
      const { data } = await api.put(`/commandes/${orderId}/statut`, { statut: newStatut });
      setOrders((prev) => prev.map((o) => (o.id === orderId ? data : o)));
    } catch (err) {
      setActionError(err.response?.data?.message || 'Impossible de mettre à jour le statut.');
    }
  };

  const openCreate = () => {
    setEditItem(null);
    setFormName(''); setFormPrice(''); setFormDesc(''); setFormCategory('Plat principal'); setFormImage(null); setFormImagePreview('');
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditItem(item);
    setFormName(item.name); setFormPrice(String(item.price)); setFormDesc(item.description || ''); setFormCategory(item.category || 'Plat principal'); setFormImage(null); setFormImagePreview(item.image || '');
    setModalOpen(true);
  };

  const handleSaveMenu = async (e) => {
    e.preventDefault();
    setFormSaving(true);
    setActionError('');

    let imageUrl = formImagePreview;
    if (formImage) {
      setFormUploading(true);
      try {
        const fd = new FormData();
        fd.append('file', formImage);
        fd.append('folder', 'menus');
        const { data } = await api.post('/upload', fd, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        imageUrl = data.url;
      } catch (err) {
        setActionError('Erreur lors du téléchargement de l\'image.');
        setFormSaving(false);
        setFormUploading(false);
        return;
      }
      setFormUploading(false);
    }

    const payload = {
      name: formName,
      price: parseFloat(formPrice),
      description: formDesc,
      category: formCategory,
      image: imageUrl || undefined,
    };

    try {
      if (editItem) {
        const { data } = await api.put(`/menus/${editItem.id}`, payload);
        setMenus((prev) => prev.map((m) => (m.id === editItem.id ? data : m)));
      } else {
        const { data } = await api.post('/menus', payload);
        setMenus((prev) => [data, ...prev]);
      }
      setModalOpen(false);
    } catch (err) {
      setActionError(err.response?.data?.message || 'Impossible de sauvegarder le plat.');
    } finally {
      setFormSaving(false);
    }
  };

  const handleDeleteMenu = async (id) => {
    if (!window.confirm('Supprimer ce plat du menu ?')) return;
    setActionError('');
    try {
      await api.delete(`/menus/${id}`);
      setMenus((prev) => prev.filter((m) => m.id !== id));
    } catch (err) {
      setActionError(err.response?.data?.message || 'Impossible de supprimer le plat.');
    }
  };

  const handleRestaurantPhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingRestaurantPhoto(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('folder', 'restaurants');
      const { data } = await api.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const rest = user?.restaurant;
      if (rest) {
        await api.post('/restaurants', {
          name: rest.name,
          type: rest.type,
          image: data.url,
          category: rest.category,
          delivery_time: rest.delivery_time,
          delivery_fee: rest.delivery_fee,
        });
      }
      setActionError('');
    } catch (err) {
      setActionError('Erreur lors du téléchargement de la photo.');
    } finally {
      setUploadingRestaurantPhoto(false);
    }
  };

  const handleLogout = async (e) => {
    e.preventDefault();
    await logout();
    navigate('/auth');
  };

  const activeOrdersCount = orders.filter((o) => o.statut !== 'livree').length;

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-50/50 flex-grow">

      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-gray-900 text-gray-400 flex flex-col justify-between p-6 md:sticky md:top-0 md:h-screen flex-shrink-0">
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-2xl font-black tracking-tight text-white">
              Food<span className="text-brand-500">Dash</span>
            </Link>
            <span className="text-[10px] bg-brand-500/10 text-brand-400 font-extrabold uppercase px-2 py-0.5 rounded border border-brand-500/20">Gérant</span>
          </div>
          <nav className="space-y-1 text-sm font-semibold">
            <a href="#orders-section" className="flex items-center space-x-3 px-4 py-3 bg-brand-500 text-white rounded-xl shadow-md shadow-brand-500/10">
              <span>📊</span><span>Tableau de bord</span>
            </a>
            <a href="#orders-section" className="flex items-center space-x-3 px-4 py-3 hover:bg-gray-800 hover:text-white rounded-xl transition-all">
              <span>📦</span><span>Commandes</span>
            </a>
            <a href="#menu-section" className="flex items-center space-x-3 px-4 py-3 hover:bg-gray-800 hover:text-white rounded-xl transition-all">
              <span>🍔</span><span>Mon Menu</span>
            </a>
          </nav>
        </div>
        <div className="space-y-4 pt-6 border-t border-gray-800 mt-6 md:mt-0">
          <div className="bg-gray-800/50 p-4 rounded-2xl border border-gray-800 space-y-1.5 text-xs">
            <p className="text-gray-500 font-medium">Connecté en tant que</p>
            <p className="text-white font-extrabold text-sm truncate">{user?.name}</p>
          </div>
          <a href="#" onClick={handleLogout} className="flex items-center space-x-3 px-4 py-3 hover:bg-red-950 hover:text-red-400 rounded-xl text-xs font-bold transition-all">
            <span>🚪</span><span>Se déconnecter</span>
          </a>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-grow p-6 sm:p-10 space-y-8 max-w-7xl mx-auto w-full">

        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-gray-100">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">{user?.name || 'Dashboard Restaurant'}</h1>
            <p className="text-sm text-gray-400 mt-0.5">Portail d'administration — mises à jour toutes les 15 secondes</p>
          </div>
          <div className="flex items-center gap-2 bg-emerald-50 text-emerald-800 border border-emerald-100 px-4 py-2 rounded-2xl text-xs font-bold">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>En ligne</span>
          </div>
        </header>

        {actionError && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm font-semibold rounded-2xl px-4 py-3">
            ⚠️ {actionError}
          </div>
        )}

        {/* Restaurant photo */}
        <section className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-extrabold text-lg text-gray-900">Photo du restaurant</h2>
          </div>
          <div className="p-6">
            <div className="flex items-center gap-6">
              <div className="w-32 h-32 rounded-2xl overflow-hidden bg-gray-100 flex-shrink-0">
                {user?.restaurant?.image ? (
                  <img src={user.restaurant.image} alt={user.restaurant.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-300 text-4xl">🍽</div>
                )}
              </div>
              <div className="flex-grow">
                <p className="text-sm text-gray-500 mb-2">Téléchargez une photo pour votre restaurant (format JPEG, PNG, max 5 Mo)</p>
                <input type="file" accept="image/*" onChange={handleRestaurantPhotoUpload} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-brand-50 file:text-brand-700 hover:file:bg-brand-100" />
                {uploadingRestaurantPhoto && <p className="text-xs text-gray-400 mt-2">Téléchargement en cours...</p>}
              </div>
            </div>
          </div>
        </section>

        {/* Orders */}
        <section id="orders-section" className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-extrabold text-lg text-gray-900">Commandes en cours</h2>
            <span className="bg-brand-100 text-brand-600 font-bold text-xs px-2.5 py-1 rounded-full">
              {activeOrdersCount} actives
            </span>
          </div>

          {loadingOrders ? (
            <div className="p-8 text-center text-gray-400">
              <div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
              Chargement des commandes...
            </div>
          ) : orders.length === 0 ? (
            <div className="p-8 text-center text-gray-400">
              <span className="text-3xl">📭</span>
              <p className="mt-2 font-semibold">Aucune commande pour l'instant.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50/55 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">
                    <th className="px-6 py-4">ID</th>
                    <th className="px-6 py-4">Client</th>
                    <th className="px-6 py-4">Plats</th>
                    <th className="px-6 py-4">Total</th>
                    <th className="px-6 py-4">Statut</th>
                    <th className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm font-semibold text-gray-700">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50/30 transition-colors">
                      <td className="px-6 py-4 text-brand-500 font-bold">#{order.id}</td>
                      <td className="px-6 py-4">{order.user?.name || '—'}</td>
                      <td className="px-6 py-4 text-xs text-gray-500 max-w-[200px] truncate">
                        {(order.items || []).map((i) => `${i.quantity}x ${i.name}`).join(', ')}
                      </td>
                      <td className="px-6 py-4 font-black">{parseFloat(order.total).toFixed(3)} TND</td>
                      <td className="px-6 py-4"><StatusBadge statut={order.statut} /></td>
                      <td className="px-6 py-4 text-right">
                        {order.statut === 'en_attente' && (
                          <div className="flex justify-end gap-2">
                            <button onClick={() => handleUpdateStatut(order.id, 'acceptee')} className="px-3 py-1.5 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs rounded-lg shadow-sm transition-colors">
                              Accepter
                            </button>
                            <button onClick={() => handleUpdateStatut(order.id, 'refusee')} className="px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white font-bold text-xs rounded-lg shadow-sm transition-colors">
                              Refuser
                            </button>
                          </div>
                        )}
                        {order.statut === 'acceptee' && (
                          <button onClick={() => handleUpdateStatut(order.id, 'en_preparation')} className="px-3 py-1.5 bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs rounded-lg shadow-sm transition-colors">
                            Commencer prep.
                          </button>
                        )}
                        {order.statut === 'en_preparation' && (
                          <button onClick={() => handleUpdateStatut(order.id, 'prete')} className="px-3 py-1.5 bg-purple-500 hover:bg-purple-600 text-white font-bold text-xs rounded-lg shadow-sm transition-colors">
                            Marquer Prêt
                          </button>
                        )}
                        {order.statut === 'prete' && (
                          <span className="text-xs text-gray-400 italic">En attente livreur</span>
                        )}
                        {order.statut === 'en_livraison' && (
                          <span className="text-xs text-gray-500 font-semibold">🛵 {order.livreur?.name || 'Livreur assigné'}</span>
                        )}
                        {order.statut === 'livree' && (
                          <span className="text-xs text-emerald-600 font-bold">✔ Livrée</span>
                        )}
                        {order.statut === 'refusee' && (
                          <span className="text-xs text-red-600 font-bold">✖ Refusée</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Menu management */}
        <section id="menu-section" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-gray-900 tracking-tight">Mon Menu</h2>
              <p className="text-xs text-gray-400 mt-0.5">Gérez la carte de votre restaurant</p>
            </div>
            <button
              onClick={openCreate}
              className="inline-flex items-center px-4 py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm rounded-xl shadow-md shadow-brand-500/10 active:scale-95 transition-all"
            >
              ➕ Ajouter un plat
            </button>
          </div>

          {loadingMenus ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1,2,3,4].map((n) => (
                <div key={n} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden animate-pulse">
                  <div className="h-40 bg-gray-100" />
                  <div className="p-5 space-y-2">
                    <div className="h-4 bg-gray-100 rounded w-3/4" />
                    <div className="h-3 bg-gray-100 rounded w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : menus.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-3xl border border-gray-100 shadow-sm text-gray-400">
              <span className="text-4xl">🍽</span>
              <p className="mt-2 font-semibold">Aucun plat au menu. Ajoutez votre premier plat !</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {menus.map((item) => (
                <div key={item.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow">
                  <div className="h-40 bg-gray-100 relative">
                    <img
                      src={platImageUrl(item, 400)}
                      alt={item.name}
                      data-plat-name={item.name}
                      className="w-full h-full object-cover"
                      onError={platImageOnError}
                    />
                    {!item.is_available && (
                      <div className="absolute inset-0 bg-gray-900/60 flex items-center justify-center">
                        <span className="text-white text-xs font-bold bg-gray-800 px-2 py-1 rounded-lg">Indisponible</span>
                      </div>
                    )}
                  </div>
                  <div className="p-5 flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex items-baseline justify-between mb-1.5">
                        <h3 className="font-extrabold text-gray-900 text-base">{item.name}</h3>
                        <span className="font-black text-brand-500 text-sm">{parseFloat(item.price).toFixed(3)} TND</span>
                      </div>
                      <p className="text-xs text-gray-400 leading-relaxed mb-4 line-clamp-2">{item.description}</p>
                    </div>
                    <div className="flex gap-2 pt-3 border-t border-gray-50">
                      <button
                        onClick={() => openEdit(item)}
                        className="flex-1 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-lg text-xs transition-colors"
                      >
                        Modifier
                      </button>
                      <button
                        onClick={() => handleDeleteMenu(item.id)}
                        className="px-3 py-2 bg-red-50 hover:bg-red-100 text-red-600 font-bold rounded-lg text-xs transition-colors"
                      >
                        Supprimer
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Modal: Add/Edit plat */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={() => setModalOpen(false)}></div>
          <div className="relative bg-white rounded-3xl shadow-xl w-full max-w-md border border-gray-100 p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="font-extrabold text-lg text-gray-900">{editItem ? 'Modifier le plat' : 'Ajouter un nouveau plat'}</h3>
              <button onClick={() => setModalOpen(false)} className="text-gray-400 hover:text-gray-600 font-bold text-lg p-1.5">✕</button>
            </div>

            <form onSubmit={handleSaveMenu} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Nom du plat</label>
                <input type="text" required value={formName} onChange={(e) => setFormName(e.target.value)} placeholder="Ex: Couscous Royal"
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-500 focus:bg-white text-gray-700 dark:bg-slate-900 dark:border-slate-700 dark:text-white dark:focus:bg-slate-900 dark:focus:text-white" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Prix (TND)</label>
                <input type="number" step="0.001" required value={formPrice} onChange={(e) => setFormPrice(e.target.value)} placeholder="Ex: 18.500"
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-500 focus:bg-white text-gray-700 dark:bg-slate-900 dark:border-slate-700 dark:text-white dark:focus:bg-slate-900 dark:focus:text-white" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Description</label>
                <textarea rows="2" value={formDesc} onChange={(e) => setFormDesc(e.target.value)} placeholder="Ingrédients, garnitures..."
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-500 focus:bg-white text-gray-700 dark:bg-slate-900 dark:border-slate-700 dark:text-white dark:focus:bg-slate-900 dark:focus:text-white" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Catégorie</label>
                <select value={formCategory} onChange={(e) => setFormCategory(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-gray-700 focus:outline-none dark:bg-slate-900 dark:border-slate-700 dark:text-white">
                  <option>Plat principal</option>
                  <option>Entrée</option>
                  <option>Dessert</option>
                  <option>Boisson</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Photo du plat</label>
                {formImagePreview && (
                  <img src={formImagePreview} alt="Plat" className="w-full h-32 object-cover rounded-xl mb-2" />
                )}
                <input type="file" accept="image/*" onChange={(e) => { setFormImage(e.target.files[0]); if (e.target.files[0]) setFormImagePreview(URL.createObjectURL(e.target.files[0])); }} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-brand-50 file:text-brand-700 hover:file:bg-brand-100" />
                {formUploading && <p className="text-xs text-gray-400 mt-1">Téléchargement...</p>}
              </div>
              {actionError && <p className="text-xs text-red-600 font-semibold">{actionError}</p>}
              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setModalOpen(false)} className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl text-xs transition-colors">
                  Annuler
                </button>
                <button type="submit" disabled={formSaving} className="flex-1 py-3 bg-brand-500 hover:bg-brand-600 disabled:opacity-60 text-white font-bold rounded-xl shadow-md shadow-brand-500/10 text-xs transition-colors">
                  {formSaving ? 'Sauvegarde...' : editItem ? 'Enregistrer' : 'Ajouter'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
