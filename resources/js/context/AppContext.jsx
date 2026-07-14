import React, { createContext, useState, useEffect, useCallback } from 'react';
import api from '../api/axios';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {

  // ── AUTH STATE ─────────────────────────────────────────────────────────────
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('fooddash_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [token, setToken] = useState(() => localStorage.getItem('fooddash_token') || null);

  // ── CART STATE ─────────────────────────────────────────────────────────────
  // Each cart item: { id, menu_id, restaurant_id, name, price, qty }
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('fooddash_cart');
    if (!saved) return [];
    try {
      const parsed = JSON.parse(saved);
      // Discard old demo items that don't have menu_id (pre-API format)
      return parsed.filter(item => item.menu_id !== undefined);
    } catch {
      return [];
    }
  });

  // ── Persist to localStorage ────────────────────────────────────────────────
  useEffect(() => {
    if (user) {
      localStorage.setItem('fooddash_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('fooddash_user');
    }
  }, [user]);

  useEffect(() => {
    if (token) {
      localStorage.setItem('fooddash_token', token);
    } else {
      localStorage.removeItem('fooddash_token');
    }
  }, [token]);

  useEffect(() => {
    localStorage.setItem('fooddash_cart', JSON.stringify(cart));
  }, [cart]);

  // Cross-tab sync
  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === 'fooddash_cart' && e.newValue) {
        setCart(JSON.parse(e.newValue));
      }
      if (e.key === 'fooddash_user') {
        setUser(e.newValue ? JSON.parse(e.newValue) : null);
      }
      if (e.key === 'fooddash_token') {
        setToken(e.newValue || null);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // ── DARK MODE SYNC ────────────────────────────────────────────────────────
useEffect(() => {
  if (user?.pref_dark_mode) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}, [user?.pref_dark_mode]);

// ── AUTH OPERATIONS ────────────────────────────────────────────────────────

  /**
   * Resend the email verification link.
   */
  const resendVerification = useCallback(async () => {
    try {
      const { data } = await api.post('/auth/email/resend');
      return { success: true, message: data.message };
    } catch (err) {
      const message = err.response?.data?.message
        || 'Impossible de renvoyer l\'email de vérification.';
      return { success: false, error: message };
    }
  }, []);

  /**
   * Register a new account via the API.
   * Returns { success, error, pending }
   */
  const register = useCallback(async ({ name, email, phone, address, cin, image, password, password_confirmation, role, restaurant_name, category, vehicle_type, delivery_zone }) => {
    try {
      const { data } = await api.post('/auth/register', {
        name,
        email,
        phone,
        address,
        cin,
        image,
        password,
        password_confirmation,
        role,
        restaurant_name,
        category,
        vehicle_type,
        delivery_zone,
      });

      return { success: true, pending: role === 'restaurant' || role === 'livreur', message: data.message, user: data.user, token: data.token };
    } catch (err) {
      const message = err.response?.data?.message
        || Object.values(err.response?.data?.errors || {})[0]?.[0]
        || 'Une erreur est survenue lors de l\'inscription.';
      return { success: false, error: message };
    }
  }, []);

  /**
   * Send a password reset request.
   */
  const forgotPassword = useCallback(async ({ email }) => {
    try {
      const { data } = await api.post('/auth/forgot-password', { email });
      return { success: true, message: data.message, token: data.token || null };
    } catch (err) {
      const message = err.response?.data?.message
        || Object.values(err.response?.data?.errors || {})[0]?.[0]
        || 'Impossible de demander la réinitialisation du mot de passe.';
      return { success: false, error: message };
    }
  }, []);

  /**
   * Reset the password using a reset token.
   */
  const resetPassword = useCallback(async ({ email, token, password, password_confirmation }) => {
    try {
      const { data } = await api.post('/auth/reset-password', {
        email,
        token,
        password,
        password_confirmation,
      });
      return { success: true, message: data.message };
    } catch (err) {
      const message = err.response?.data?.message
        || Object.values(err.response?.data?.errors || {})[0]?.[0]
        || 'Impossible de réinitialiser le mot de passe.';
      return { success: false, error: message };
    }
  }, []);

  /**
   * Login via the API.
   * Returns { success, error }
   */
  const login = useCallback(async ({ email, password }) => {
    try {
      const { data } = await api.post('/auth/login', { email, password });
      setUser(data.user);
      setToken(data.token);
      return { success: true, user: data.user };
    } catch (err) {
      const message = err.response?.data?.message
        || Object.values(err.response?.data?.errors || {})[0]?.[0]
        || 'Identifiants incorrects.';
      return { success: false, error: message };
    }
  }, []);

  /**
   * Logout — revoke token on the server then clear local state.
   */
  const logout = useCallback(async () => {

        // Dark mode side‑effect – keep <html> class in sync
        if (user?.pref_dark_mode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    try {
      await api.post('/auth/logout');
    } catch (_) {
      // Ignore errors — still clear local state
    } finally {
      setUser(null);
      setToken(null);
      setCart([]);
    }
  }, []);

  // ── DARK MODE TOGGLE ────────────────────────────────────────────────────────
/**
 * Update the authenticated user's profile.
 */
const updateProfile = useCallback(async (updates) => {
  if (!user) return { success: false, error: 'Utilisateur non authentifié.' };

  try {
    const { data } = await api.put('/auth/me', updates);
    setUser(data.user);
    return { success: true, user: data.user };
  } catch (err) {
    const message = err.response?.data?.message
      || Object.values(err.response?.data?.errors || {})[0]?.[0]
      || 'Impossible de mettre à jour le profil.';
    return { success: false, error: message };
  }
}, [user]);

/**
 * Toggle the user's dark‑mode preference.
 * Calls updateProfile under the hood.
 */
const toggleDarkMode = useCallback(async () => {
    if (!user) return false;
    const newPref = !user.pref_dark_mode;
    const result = await updateProfile({ pref_dark_mode: newPref });
    if (result.success) {
      // optimistic update (updateProfile already updates state)
      setUser((prev) => ({ ...prev, pref_dark_mode: newPref }));
      return true;
    }
    return false;
  }, [user, updateProfile]);

  // ── CART OPERATIONS ───────────────────────────────────────────────────────

  /**
   * Add a menu item to cart.
   * If cart already has items from a DIFFERENT restaurant, warn and clear.
   * @param {{ menu_id, restaurant_id, name, price }} item
   */
  const addToCart = useCallback(({ menu_id, restaurant_id, name, price }) => {
    setCart((prev) => {
      // Check restaurant consistency
      if (prev.length > 0 && prev[0].restaurant_id !== restaurant_id) {
        const confirm = window.confirm(
          'Votre panier contient des articles d\'un autre restaurant. Vider le panier et ajouter ce plat ?'
        );
        if (!confirm) return prev;
        prev = [];
      }

      const existing = prev.find((item) => item.menu_id === menu_id);
      if (existing) {
        return prev.map((item) =>
          item.menu_id === menu_id ? { ...item, qty: item.qty + 1 } : item
        );
      }

      const nextId = prev.length > 0 ? Math.max(...prev.map((i) => i.id)) + 1 : 0;
      return [...prev, { id: nextId, menu_id, restaurant_id, name, price, qty: 1 }];
    });
  }, []);

  const changeCartQty = useCallback((id, delta) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const nextQty = item.qty + delta;
          return { ...item, qty: nextQty < 1 ? 1 : nextQty };
        }
        return item;
      })
    );
  }, []);

  const deleteCartItem = useCallback((id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  // ── ORDER OPERATIONS ───────────────────────────────────────────────────────

  /**
   * Place an order via the API.
   * Returns { success, orderId, error }
   */
  const createOrder = useCallback(async (adresse, payment_method) => {
    if (cart.length === 0) return { success: false, error: 'Panier vide.' };
    if (!user) return { success: false, error: 'Vous devez être connecté pour commander.' };

    const restaurant_id = cart[0].restaurant_id;
    const items = cart.map(({ menu_id, qty }) => ({ menu_id, quantity: qty }));

    try {
      const { data } = await api.post('/commandes', {
        restaurant_id,
        adresse,
        items,
        payment_method
      });
      clearCart();
      return { success: true, orderId: data.id };
    } catch (err) {
      const message = err.response?.data?.message || 'Impossible de passer la commande.';
      return { success: false, error: message };
    }
  }, [cart, user, clearCart]);

  return (
    <AppContext.Provider value={{
      // Auth
      user,
      token,
      login,
      logout,
      register,
      forgotPassword,
      resetPassword,
      isAuthenticated: !!token,
      resendVerification,
      // Cart
      cart,
      addToCart,
      changeCartQty,
      deleteCartItem,
      clearCart,
      // Orders
      createOrder,
      // Profile
      updateProfile,
      toggleDarkMode,
    }}>
      {children}
    </AppContext.Provider>
  );
};
