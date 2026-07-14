import React, { useState, useEffect, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import api from '../api/axios';

const TABS = {
  PENDING: 'pending',
  RESTAURANTS: 'restaurants',
  LIVREURS: 'livreurs',
  USERS: 'users',
};

export default function AdminDashboard() {
  const { user } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState(TABS.PENDING);

  if (user?.role !== 'admin') {
    return (
      <main className="flex-grow flex items-center justify-center px-4 py-20">
        <div className="text-center">
          <p className="text-xl font-bold text-red-600">⛔ Accès refusé</p>
          <p className="text-gray-600 dark:text-slate-300 mt-2">Vous ne disposez pas des droits d'accès administrateur.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-grow px-4 sm:px-6 py-8 dark:bg-slate-950">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">🛡️ Tableau de Bord Admin</h1>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-gray-200 dark:border-slate-700 pb-2">
          {[
            { key: TABS.PENDING, label: 'Approbations', emoji: '📋' },
            { key: TABS.RESTAURANTS, label: 'Restaurants', emoji: '🏪' },
            { key: TABS.LIVREURS, label: 'Livreurs', emoji: '🛵' },
            { key: TABS.USERS, label: 'Utilisateurs', emoji: '👥' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-t-xl text-sm font-bold transition-all ${
                activeTab === tab.key
                  ? 'bg-brand-500 text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {tab.emoji} {tab.label}
            </button>
          ))}
        </div>

        {activeTab === TABS.PENDING && <PendingRestaurants />}
        {activeTab === TABS.RESTAURANTS && <AllRestaurants />}
        {activeTab === TABS.LIVREURS && <LivreurManager />}
        {activeTab === TABS.USERS && <UsersManager />}
      </div>
    </main>
  );
}

/* ─── Tab 1: Pending restaurant and livreur approvals ─── */
function PendingRestaurants() {
  const [pending, setPending] = useState([]);
  const [pendingLivreurs, setPendingLivreurs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rejectReason, setRejectReason] = useState({});
  const [showRejectForm, setShowRejectForm] = useState({});
  const [message, setMessage] = useState('');

  useEffect(() => { fetchPending(); }, []);

  const fetchPending = async () => {
    try {
      const [restRes, livreurRes] = await Promise.all([
        api.get('/admin/restaurants/pending'),
        api.get('/admin/pending-livreurs'),
      ]);
      setPending(restRes.data);
      setPendingLivreurs(livreurRes.data);
    } catch (err) {
      setMessage('Erreur lors du chargement.');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (userId, role) => {
    try {
      if (role === 'restaurant') {
        await api.post(`/admin/restaurants/${userId}/approve`);
        setMessage('Restaurant approuvé !');
      } else {
        await api.post(`/admin/livreurs/${userId}/approve`);
        setMessage('Livreur approuvé !');
      }
      fetchPending();
    } catch (err) {
      setMessage('Erreur lors de l\'approbation.');
    }
  };

  const handleReject = async (userId, role) => {
    if (!rejectReason[userId]?.trim()) {
      setMessage('Veuillez entrer une raison de rejet.');
      return;
    }
    try {
      if (role === 'restaurant') {
        await api.post(`/admin/restaurants/${userId}/reject`, { reason: rejectReason[userId] });
        setMessage('Restaurant rejeté.');
      } else {
        await api.post(`/admin/livreurs/${userId}/reject`, { reason: rejectReason[userId] });
        setMessage('Livreur rejeté.');
      }
      setRejectReason((prev) => ({ ...prev, [userId]: '' }));
      setShowRejectForm((prev) => ({ ...prev, [userId]: false }));
      fetchPending();
    } catch (err) {
      setMessage('Erreur lors du rejet.');
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Chargement...</div>;

  return (
    <SectionCard title={`Approbations en attente (${pending.length + pendingLivreurs.length})`} message={message}>
      {/* Pending Restaurants */}
      {pending.length > 0 && (
        <div className="border-b border-gray-100 dark:border-slate-700 pb-2">
          <div className="px-6 py-3 bg-brand-50 dark:bg-brand-900/20">
            <h3 className="font-bold text-sm text-brand-700 dark:text-brand-300">🍴 Restaurants ({pending.length})</h3>
          </div>
          {pending.map((restaurant) => (
            <div key={restaurant.id} className="p-6 hover:bg-gray-50 dark:hover:bg-slate-800 transition border-b border-gray-50 dark:border-slate-800">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">{restaurant.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-slate-300 mt-2"><strong>Email:</strong> {restaurant.email}</p>
                  <p className="text-sm text-gray-600 dark:text-slate-300"><strong>Téléphone:</strong> {restaurant.phone}</p>
                  <p className="text-sm text-gray-600 dark:text-slate-300"><strong>Adresse:</strong> {restaurant.address}</p>
                  {restaurant.restaurant && (
                    <p className="text-sm text-gray-600 dark:text-slate-300 mt-2"><strong>Catégorie:</strong> {restaurant.restaurant.type}</p>
                  )}
                  {restaurant.restaurant?.image && (
                    <img src={restaurant.restaurant.image} alt={restaurant.name} className="mt-3 w-full h-32 object-cover rounded-xl" />
                  )}
                </div>
                <div className="space-y-3">
                  <button onClick={() => handleApprove(restaurant.id, 'restaurant')} className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-lg transition">✅ Approuver</button>
                  <button onClick={() => setShowRejectForm((prev) => ({ ...prev, [restaurant.id]: !prev[restaurant.id] }))} className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-lg transition">❌ Rejeter</button>
                  {showRejectForm[restaurant.id] && (
                    <div className="mt-3 space-y-2">
                      <textarea value={rejectReason[restaurant.id] || ''} onChange={(e) => setRejectReason((prev) => ({ ...prev, [restaurant.id]: e.target.value }))} placeholder="Raison du rejet..." className="w-full border border-gray-300 rounded-lg p-2 text-sm dark:bg-slate-800 dark:border-slate-700 dark:text-white" rows="3" />
                      <button onClick={() => handleReject(restaurant.id, 'restaurant')} className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 rounded-lg transition">Envoyer Rejet</button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pending Livreurs */}
      {pendingLivreurs.length > 0 && (
        <div>
          <div className="px-6 py-3 bg-blue-50 dark:bg-blue-900/20">
            <h3 className="font-bold text-sm text-blue-700 dark:text-blue-300">🛵 Livreurs ({pendingLivreurs.length})</h3>
          </div>
          {pendingLivreurs.map((livreur) => (
            <div key={livreur.id} className="p-6 hover:bg-gray-50 dark:hover:bg-slate-800 transition border-b border-gray-50 dark:border-slate-800">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">{livreur.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-slate-300 mt-2"><strong>Email:</strong> {livreur.email}</p>
                  <p className="text-sm text-gray-600 dark:text-slate-300"><strong>Téléphone:</strong> {livreur.phone}</p>
                  <p className="text-sm text-gray-600 dark:text-slate-300"><strong>CIN:</strong> {livreur.cin || '—'}</p>
                  <p className="text-sm text-gray-600 dark:text-slate-300"><strong>Véhicule:</strong> {livreur.vehicle_type || '—'}</p>
                  <p className="text-sm text-gray-600 dark:text-slate-300"><strong>Zone:</strong> {livreur.delivery_zone || '—'}</p>
                </div>
                <div className="space-y-3">
                  <button onClick={() => handleApprove(livreur.id, 'livreur')} className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-lg transition">✅ Approuver</button>
                  <button onClick={() => setShowRejectForm((prev) => ({ ...prev, [livreur.id]: !prev[livreur.id] }))} className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-lg transition">❌ Rejeter</button>
                  {showRejectForm[livreur.id] && (
                    <div className="mt-3 space-y-2">
                      <textarea value={rejectReason[livreur.id] || ''} onChange={(e) => setRejectReason((prev) => ({ ...prev, [livreur.id]: e.target.value }))} placeholder="Raison du rejet..." className="w-full border border-gray-300 rounded-lg p-2 text-sm dark:bg-slate-800 dark:border-slate-700 dark:text-white" rows="3" />
                      <button onClick={() => handleReject(livreur.id, 'livreur')} className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 rounded-lg transition">Envoyer Rejet</button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {pending.length === 0 && pendingLivreurs.length === 0 && (
        <div className="p-8 text-center text-gray-500">✅ Aucune approbation en attente.</div>
      )}
    </SectionCard>
  );
}

/* ─── Tab 2: All restaurants management ─── */
function AllRestaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [editItem, setEditItem] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    try {
      const { data } = await api.get('/admin/restaurants');
      setRestaurants(data);
    } catch (err) {
      setMessage('Erreur lors du chargement.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Supprimer définitivement "${name}" ainsi que ses menus et commandes ?`)) return;
    try {
      await api.delete(`/admin/restaurants/${id}`);
      setMessage(`Restaurant "${name}" supprimé.`);
      fetchAll();
    } catch (err) {
      setMessage('Erreur lors de la suppression.');
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('folder', 'restaurants');
      const { data } = await api.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setEditItem((prev) => ({ ...prev, image: data.url }));
    } catch (err) {
      setMessage('Erreur lors du téléchargement de l\'image.');
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/admin/restaurants/${editItem.id}`, {
        name: editItem.name,
        type: editItem.type,
        description: editItem.description,
        image: editItem.image,
        opening_hours: editItem.opening_hours,
        delivery_time: editItem.delivery_time,
        delivery_fee: parseFloat(editItem.delivery_fee),
        category: editItem.category,
        is_open: editItem.is_open,
      });
      setMessage('Restaurant modifié.');
      setEditItem(null);
      fetchAll();
    } catch (err) {
      setMessage('Erreur lors de la modification.');
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Chargement...</div>;

  return (
    <SectionCard title={`Tous les restaurants (${restaurants.length})`} message={message}>
      {editItem && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-10 overflow-y-auto">
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={() => setEditItem(null)}></div>
          <form onSubmit={handleSave} className="relative bg-white rounded-3xl shadow-xl w-full max-w-lg border p-6 space-y-4 dark:bg-slate-900 dark:border-slate-700 mb-10">
            <div className="flex items-center justify-between pb-3 border-b">
              <h3 className="font-extrabold text-lg">Modifier le restaurant</h3>
              <button type="button" onClick={() => setEditItem(null)} className="text-gray-400 hover:text-gray-600 font-bold p-1">✕</button>
            </div>
            {[
              { label: 'Nom', key: 'name', type: 'text' },
              { label: 'Type', key: 'type', type: 'text' },
              { label: 'Catégorie', key: 'category', type: 'text' },
              { label: 'Horaires', key: 'opening_hours', type: 'text' },
              { label: 'Temps livraison', key: 'delivery_time', type: 'text' },
              { label: 'Frais livraison', key: 'delivery_fee', type: 'number' },
            ].map((field) => (
              <div key={field.key} className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-600">{field.label}</label>
                <input type={field.type} value={editItem[field.key] || ''} onChange={(e) => setEditItem({ ...editItem, [field.key]: e.target.value })} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-500 dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
              </div>
            ))}
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-600">Description</label>
              <textarea value={editItem.description || ''} onChange={(e) => setEditItem({ ...editItem, description: e.target.value })} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-500 dark:bg-slate-800 dark:border-slate-700 dark:text-white" rows="3" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-600">Photo du restaurant</label>
              {editItem.image && (
                <img src={editItem.image} alt="Restaurant" className="w-full h-40 object-cover rounded-xl mb-2" />
              )}
              <div className="flex items-center gap-3">
                <input type="file" accept="image/*" onChange={handleImageUpload} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-brand-50 file:text-brand-700 hover:file:bg-brand-100" />
                {uploading && <span className="text-xs text-gray-400">Téléchargement...</span>}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" id="is_open" checked={editItem.is_open} onChange={(e) => setEditItem({ ...editItem, is_open: e.target.checked })} className="w-4 h-4 text-brand-500 focus:ring-brand-500" />
              <label htmlFor="is_open" className="text-sm font-semibold">Restaurant ouvert</label>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setEditItem(null)} className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl text-sm">Annuler</button>
              <button type="submit" className="flex-1 py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl shadow-md text-sm">Enregistrer</button>
            </div>
          </form>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-xs font-black text-gray-400 uppercase tracking-widest border-b">
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Photo</th>
              <th className="px-4 py-3">Nom</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Catégorie</th>
              <th className="px-4 py-3">Note</th>
              <th className="px-4 py-3">Ouvert</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm font-semibold text-gray-700">
            {restaurants.map((r) => (
              <tr key={r.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-brand-500 font-bold">#{r.id}</td>
                <td className="px-4 py-3">
                  {r.image ? (
                    <img src={r.image} alt={r.name} className="w-10 h-10 rounded-lg object-cover" />
                  ) : (
                    <span className="text-gray-300">—</span>
                  )}
                </td>
                <td className="px-4 py-3">{r.name}</td>
                <td className="px-4 py-3 text-gray-500">{r.type}</td>
                <td className="px-4 py-3"><span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-xs">{r.category}</span></td>
                <td className="px-4 py-3">{r.rating} ⭐</td>
                <td className="px-4 py-3">{r.is_open ? <span className="text-green-600 font-bold">Oui</span> : <span className="text-red-500">Non</span>}</td>
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => setEditItem({ ...r })} className="px-3 py-1.5 bg-brand-100 hover:bg-brand-200 text-brand-700 font-bold text-xs rounded-lg transition-colors">Modifier</button>
                    <button onClick={() => handleDelete(r.id, r.name)} className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 font-bold text-xs rounded-lg transition-colors">Supprimer</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionCard>
  );
}

/* ─── Tab 3: Livreur management ─── */
function LivreurManager() {
  const [livreurs, setLivreurs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [editItem, setEditItem] = useState(null);

  useEffect(() => { fetchLivreurs(); }, []);

  const fetchLivreurs = async () => {
    try {
      const { data } = await api.get('/admin/livreurs');
      setLivreurs(data);
    } catch (err) {
      setMessage('Erreur lors du chargement.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Supprimer le livreur "${name}" ?`)) return;
    try {
      await api.delete(`/admin/livreurs/${id}`);
      setMessage(`Livreur "${name}" supprimé.`);
      fetchLivreurs();
    } catch (err) {
      setMessage('Erreur lors de la suppression.');
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/admin/livreurs/${editItem.id}`, {
        name: editItem.name,
        email: editItem.email,
        phone: editItem.phone,
        cin: editItem.cin,
        vehicle_type: editItem.vehicle_type,
        delivery_zone: editItem.delivery_zone,
        is_approved: editItem.is_approved,
      });
      setMessage('Livreur modifié.');
      setEditItem(null);
      fetchLivreurs();
    } catch (err) {
      setMessage('Erreur lors de la modification.');
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Chargement...</div>;

  return (
    <SectionCard title={`Livreurs (${livreurs.length})`} message={message}>
      {editItem && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-10 overflow-y-auto">
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={() => setEditItem(null)}></div>
          <form onSubmit={handleSave} className="relative bg-white rounded-3xl shadow-xl w-full max-w-lg border p-6 space-y-4 dark:bg-slate-900 dark:border-slate-700 mb-10">
            <div className="flex items-center justify-between pb-3 border-b">
              <h3 className="font-extrabold text-lg">Modifier le livreur</h3>
              <button type="button" onClick={() => setEditItem(null)} className="text-gray-400 hover:text-gray-600 font-bold p-1">✕</button>
            </div>
            {[
              { label: 'Nom', key: 'name', type: 'text' },
              { label: 'Email', key: 'email', type: 'email' },
              { label: 'Téléphone', key: 'phone', type: 'text' },
              { label: 'Numéro CIN', key: 'cin', type: 'text' },
              { label: 'Type de véhicule', key: 'vehicle_type', type: 'text' },
              { label: 'Zone de livraison', key: 'delivery_zone', type: 'text' },
            ].map((field) => (
              <div key={field.key} className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-600">{field.label}</label>
                <input type={field.type} value={editItem[field.key] || ''} onChange={(e) => setEditItem({ ...editItem, [field.key]: e.target.value })} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-500 dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
              </div>
            ))}
            <div className="flex items-center gap-2">
              <input type="checkbox" id="livreur_approved" checked={editItem.is_approved} onChange={(e) => setEditItem({ ...editItem, is_approved: e.target.checked })} className="w-4 h-4 text-brand-500 focus:ring-brand-500" />
              <label htmlFor="livreur_approved" className="text-sm font-semibold">Approuvé</label>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setEditItem(null)} className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl text-sm">Annuler</button>
              <button type="submit" className="flex-1 py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl shadow-md text-sm">Enregistrer</button>
            </div>
          </form>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-xs font-black text-gray-400 uppercase tracking-widest border-b">
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Nom</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">CIN</th>
              <th className="px-4 py-3">Véhicule</th>
              <th className="px-4 py-3">Zone</th>
              <th className="px-4 py-3">Livraisons</th>
              <th className="px-4 py-3">Approuvé</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm font-semibold text-gray-700">
            {livreurs.map((l) => (
              <tr key={l.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-brand-500 font-bold">#{l.id}</td>
                <td className="px-4 py-3">{l.name}</td>
                <td className="px-4 py-3 text-gray-500 text-xs">{l.email}</td>
                <td className="px-4 py-3 text-xs font-mono">{l.cin || '—'}</td>
                <td className="px-4 py-3">{l.vehicle_type || '—'}</td>
                <td className="px-4 py-3">{l.delivery_zone || '—'}</td>
                <td className="px-4 py-3">{l.deliveries_count}</td>
                <td className="px-4 py-3">{l.is_approved ? <span className="text-green-600 font-bold">Oui</span> : <span className="text-red-500">Non</span>}</td>
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => setEditItem({ ...l })} className="px-3 py-1.5 bg-brand-100 hover:bg-brand-200 text-brand-700 font-bold text-xs rounded-lg transition-colors">Modifier</button>
                    <button onClick={() => handleDelete(l.id, l.name)} className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 font-bold text-xs rounded-lg transition-colors">Supprimer</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionCard>
  );
}

/* ─── Tab 4: Users management ─── */
function UsersManager() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => { fetchUsers(); }, []);

  const fetchUsers = async () => {
    try {
      const { data } = await api.get('/admin/users');
      setUsers(data);
    } catch (err) {
      setMessage('Erreur lors du chargement.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, name, role) => {
    if (role === 'admin') {
      setMessage('Impossible de supprimer un administrateur.');
      return;
    }
    if (!window.confirm(`Supprimer l'utilisateur "${name}" ?`)) return;
    try {
      await api.delete(`/admin/users/${id}`);
      setMessage(`Utilisateur "${name}" supprimé.`);
      fetchUsers();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Erreur lors de la suppression.');
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Chargement...</div>;

  return (
    <SectionCard title={`Tous les utilisateurs (${users.length})`} message={message}>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-xs font-black text-gray-400 uppercase tracking-widest border-b">
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Nom</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Téléphone</th>
              <th className="px-4 py-3">Rôle</th>
              <th className="px-4 py-3">Approuvé</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm font-semibold text-gray-700">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-brand-500 font-bold">#{u.id}</td>
                <td className="px-4 py-3">{u.name}</td>
                <td className="px-4 py-3 text-gray-500 text-xs">{u.email}</td>
                <td className="px-4 py-3">{u.phone || '—'}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                    u.role === 'admin' ? 'bg-red-100 text-red-700' :
                    u.role === 'restaurant' ? 'bg-brand-100 text-brand-700' :
                    u.role === 'livreur' ? 'bg-blue-100 text-blue-700' :
                    'bg-gray-100 text-gray-600'
                  }`}>{u.role}</span>
                </td>
                <td className="px-4 py-3">{u.is_approved ? <span className="text-green-600 font-bold">Oui</span> : <span className="text-red-500">Non</span>}</td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => handleDelete(u.id, u.name, u.role)}
                    disabled={u.role === 'admin'}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      u.role === 'admin'
                        ? 'bg-gray-50 text-gray-300 cursor-not-allowed'
                        : 'bg-red-50 hover:bg-red-100 text-red-600'
                    }`}
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionCard>
  );
}

/* ─── Shared card wrapper ─── */
function SectionCard({ title, message, children }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-lg overflow-hidden dark:bg-slate-900 dark:border-slate-700">
      <div className="bg-gradient-to-r from-brand-500 to-brand-600 px-6 py-4">
        <h2 className="text-xl font-bold text-white">{title}</h2>
      </div>
      {message && (
        <div className={`px-6 py-3 text-sm font-semibold ${message.includes('Erreur') ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
          {message}
        </div>
      )}
      {children}
    </div>
  );
}
