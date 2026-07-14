import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { platImageUrl, platImageOnError } from '../utils/images';

export default function Panier() {
  const { cart, changeCartQty, deleteCartItem, createOrder, user } = useContext(AppContext);
  const [address, setAddress] = useState(user?.address || 'Rue du Lac Biwa, Les Berges du Lac 1, Tunis');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const subtotal    = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee = 2.500;
  const discount    = appliedPromo ? subtotal * 0.1 : 0;
  const total       = subtotal > 0 ? subtotal + deliveryFee - discount : 0;

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'TUNISIA10') {
      setAppliedPromo(true);
      alert('Code promo appliqué : 10% de réduction !');
    } else {
      alert('Code promo invalide (Essayez : TUNISIA10)');
    }
  };

  const handleConfirmOrder = async () => {
    if (cart.length === 0) return;

    if (!user) {
      navigate('/auth');
      return;
    }

    setLoading(true);
    setError('');

    const result = await createOrder(address, paymentMethod);
    setLoading(false);

    if (result.success) {
      navigate(`/suivi?id=${result.orderId}`);
    } else {
      setError(result.error || 'Une erreur est survenue lors de la commande.');
    }
  };

  return (
    <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16">
      <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-8">Mon Panier</h1>

      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 text-red-700 text-sm font-semibold rounded-2xl px-4 py-3">
          ⚠️ {error}
        </div>
      )}

      {!user && cart.length > 0 && (
        <div className="mb-6 bg-amber-50 border border-amber-200 text-amber-800 text-sm font-semibold rounded-2xl px-4 py-3 flex items-center gap-2">
          🔒 Vous devez être <Link to="/auth" className="underline font-bold">connecté</Link> pour confirmer votre commande.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

        {/* Left: Items */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden p-6">
            {cart.length > 0 ? (
              <div className="space-y-6 divide-y divide-gray-100">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 py-4 first:pt-0">
                    <img
                      src={platImageUrl(item, 100)}
                      alt={item.name}
                      data-plat-name={item.name}
                      className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-2xl bg-gray-50 flex-shrink-0"
                      onError={platImageOnError}
                    />
                    <div className="flex-grow min-w-0">
                      <h3 className="font-bold text-gray-900 text-sm sm:text-base truncate">{item.name}</h3>
                      <p className="text-xs text-gray-400 mt-1">{item.price.toFixed(3)} TND</p>
                      <span className="inline-block sm:hidden text-brand-500 font-extrabold text-xs mt-1">
                        {(item.price * item.qty).toFixed(3)} TND
                      </span>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-3">
                      <button
                        onClick={() => changeCartQty(item.id, -1)}
                        className="w-8 h-8 rounded-full border border-gray-200 hover:border-brand-500 text-gray-600 hover:text-brand-500 flex items-center justify-center font-bold text-sm bg-white hover:bg-brand-50 active:scale-90 transition-all"
                      >-</button>
                      <span className="font-bold text-sm text-gray-800 w-6 text-center">{item.qty}</span>
                      <button
                        onClick={() => changeCartQty(item.id, 1)}
                        className="w-8 h-8 rounded-full border border-gray-200 hover:border-brand-500 text-gray-600 hover:text-brand-500 flex items-center justify-center font-bold text-sm bg-white hover:bg-brand-50 active:scale-90 transition-all"
                      >+</button>
                    </div>
                    <div className="hidden sm:block text-right w-24 flex-shrink-0">
                      <span className="font-black text-gray-900 text-sm">{(item.price * item.qty).toFixed(3)} TND</span>
                    </div>
                    <button
                      onClick={() => deleteCartItem(item.id)}
                      className="text-gray-300 hover:text-red-500 p-1.5 rounded-lg hover:bg-red-50 transition-colors"
                    >
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <span className="text-6xl mb-4">🛒</span>
                <h2 className="font-extrabold text-xl text-gray-900">Votre panier est vide</h2>
                <p className="text-sm text-gray-400 mt-2 max-w-xs">Parcourez nos restaurants et ajoutez des plats délicieux.</p>
                <Link to="/" className="mt-6 inline-flex px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl shadow-md transition-colors text-sm">
                  Continuer mes achats
                </Link>
              </div>
            )}
          </div>

          <div className="flex justify-between items-center px-4">
            <Link to="/" className="text-sm font-semibold text-brand-500 hover:text-brand-600 flex items-center gap-1 transition-colors">
              &larr; Continuer mes achats
            </Link>
          </div>
        </div>

        {/* Right: Summary */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-6">
            <h2 className="font-extrabold text-lg text-gray-900 pb-3 border-b border-gray-100">Récapitulatif</h2>

            <div className="space-y-3 text-sm font-medium">
              <div className="flex justify-between text-gray-500">
                <span>Sous-total</span>
                <span className="text-gray-800">{subtotal.toFixed(3)} TND</span>
              </div>
              {appliedPromo && (
                <div className="flex justify-between text-emerald-600">
                  <span>Réduction (10%)</span>
                  <span>-{discount.toFixed(3)} TND</span>
                </div>
              )}
              <div className="flex justify-between text-gray-500">
                <span>Frais de livraison</span>
                <span className="text-gray-800">{deliveryFee.toFixed(3)} TND</span>
              </div>
              <hr className="border-gray-100 my-2" />
              <div className="flex justify-between text-base font-extrabold">
                <span className="text-gray-900">Total</span>
                <span className="text-brand-500">{total.toFixed(3)} TND</span>
              </div>
            </div>

            {/* Address */}
            <div className="space-y-2 pt-2">
              <label htmlFor="address" className="block text-xs font-bold text-gray-700 uppercase tracking-wider">Adresse de livraison</label>
              <div className="relative rounded-xl border border-gray-200 bg-white focus-within:border-brand-500/50 transition-all p-3 dark:bg-slate-900 dark:border-slate-700">
                <input
                  type="text"
                  id="address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-transparent focus:outline-none text-gray-700 text-sm dark:text-white"
                  placeholder="Saisissez votre adresse complète..."
                />
              </div>
            </div>

            {/* Payment Method */}
            <div className="space-y-2 pt-2 border-t border-gray-100 mt-4">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Méthode de paiement</label>
              <div className="grid grid-cols-1 gap-2">
                <label className={`cursor-pointer p-3 border rounded-xl flex items-center gap-3 transition-all ${paymentMethod === 'cash' ? 'border-brand-500 bg-brand-50' : 'border-gray-200 hover:border-gray-300 dark:border-slate-700 dark:hover:border-slate-600'}`}>
                  <input type="radio" name="payment" value="cash" checked={paymentMethod === 'cash'} onChange={() => setPaymentMethod('cash')} className="w-4 h-4 text-brand-500 focus:ring-brand-500 border-gray-300" />
                  <span className="text-sm font-semibold text-gray-800 flex items-center gap-2 dark:text-white">💵 Paiement à la livraison</span>
                </label>
                <label className={`cursor-pointer p-3 border rounded-xl flex items-center gap-3 transition-all ${paymentMethod === 'card' ? 'border-brand-500 bg-brand-50' : 'border-gray-200 hover:border-gray-300 dark:border-slate-700 dark:hover:border-slate-600'}`}>
                  <input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} className="w-4 h-4 text-brand-500 focus:ring-brand-500 border-gray-300" />
                  <span className="text-sm font-semibold text-gray-800 flex items-center gap-2 dark:text-white">💳 Carte bancaire</span>
                </label>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={handleConfirmOrder}
                disabled={cart.length === 0 || loading}
                className={`block text-center w-full bg-brand-500 hover:bg-brand-600 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-brand-500/20 active:scale-95 transition-all duration-150 text-sm ${
                  (cart.length === 0 || loading) ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''
                }`}
              >
                {loading ? 'Traitement en cours...' : 'Confirmer la commande'}
              </button>
            </div>
          </div>

          {/* Promo code */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Code Promo</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Ex: TUNISIA10"
                className="flex-grow border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-brand-500/50"
              />
              <button
                onClick={handleApplyPromo}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold px-4 py-2 rounded-xl text-xs transition-colors"
              >
                Appliquer
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
