import React, { useState, useContext } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import api from '../api/axios';

export default function Navbar() {
  const { cart, user, logout, toggleDarkMode } = useContext(AppContext);

  const handleToggleDark = async () => {
    if (!user) return;
    try {
      await toggleDarkMode();
    } catch (e) {
      console.error('Failed to toggle dark mode', e);
    }
  };

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const totalCartItems = cart.reduce((sum, item) => sum + item.qty, 0);

  // Helper to determine active routes
  const linkClass = ({ isActive }) => 
    `${isActive ? 'text-brand-500' : 'text-gray-600 dark:text-white hover:text-brand-500 dark:hover:text-brand-500'} font-semibold text-sm transition-colors duration-200`;

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-slate-950 border-b border-gray-100 dark:border-slate-800 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                Food<span className="text-brand-500">Dash</span>
              </span>
              <div className={`h-2.5 w-2.5 rounded-full bg-brand-500 ${location.pathname === '/' ? 'animate-ping' : ''}`}></div>
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex space-x-8 text-sm font-semibold">
            <NavLink to="/" className={linkClass} end>Accueil</NavLink>
            <NavLink to="/restaurants" className={linkClass}>Restaurants</NavLink>
            {user ? (
              <NavLink to="/profile" className={linkClass}>Mon profil</NavLink>
            ) : (
              <NavLink to="/auth" className={linkClass}>Mon compte</NavLink>
            )}
            {user?.role === 'admin' && (
              <NavLink to="/admin/restaurants" className={({ isActive }) => `${isActive ? 'text-purple-600 dark:text-white' : 'text-purple-500 dark:text-white hover:text-purple-700 dark:hover:text-white'} font-semibold text-xs transition-colors duration-200`}>
                🛡️ Admin
              </NavLink>
            )}
            {user?.role === 'restaurant' && (
              <NavLink to="/dashboard-restaurant" className={({ isActive }) => `${isActive ? 'text-brand-500' : 'text-gray-500 dark:text-white hover:text-brand-500 dark:hover:text-white'} font-semibold text-xs transition-colors duration-200`}>Resto Dashboard</NavLink>
            )}
            {user?.role === 'livreur' && (
              <NavLink to="/dashboard-livreur" className={({ isActive }) => `${isActive ? 'text-brand-500' : 'text-gray-500 dark:text-white hover:text-brand-500 dark:hover:text-white'} font-semibold text-xs transition-colors duration-200`}>Livreur Dashboard</NavLink>
            )}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            
            {/* Cart Button */}
            <Link to="/panier" className="relative p-2.5 text-gray-500 dark:text-white hover:text-brand-500 dark:hover:text-white transition-all duration-200 hover:scale-105" id="cart-btn">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {totalCartItems > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/3 -translate-y-1/3 bg-brand-500 rounded-full shadow-sm" id="cart-badge">
                  {totalCartItems}
                </span>
              )}
            </Link>

            {/* Auth Button / User Profile */}
            {user ? (
              <div className="hidden sm:flex items-center space-x-3">
                <Link to="/profile" className="text-right hover:opacity-80 transition-opacity">
                  <p className="text-xs font-bold text-gray-700 hover:text-brand-500 dark:text-white">{user.name}</p>
                  <p className="text-[9px] uppercase font-black text-brand-500 tracking-wider">{user.role}</p>
                </Link>
                {/* Dark mode toggle */}
                <button
                  onClick={handleToggleDark}
                  className="inline-flex items-center px-3.5 py-1.5 border border-gray-200 text-xs font-bold rounded-xl text-gray-500 hover:text-brand-500 hover:border-brand-500 hover:bg-brand-50 dark:border-slate-600 dark:text-white dark:hover:text-brand-500 dark:hover:border-brand-500 dark:hover:bg-slate-900 active:scale-95 transition-all duration-150 mr-2"
                >
                  {user?.pref_dark_mode ? '🌙 Mode sombre' : '☀️ Light mode'}
                </button>
                <button 
                  onClick={logout}
                  className="inline-flex items-center px-3.5 py-1.5 border border-gray-200 text-xs font-bold rounded-xl text-gray-500 hover:text-red-500 hover:border-red-100 hover:bg-red-50 dark:border-slate-600 dark:text-white dark:hover:text-red-400 dark:hover:border-red-800 dark:hover:bg-red-950 active:scale-95 transition-all duration-150"
                >
                  Déconnexion
                </button>
              </div>
            ) : (
              <Link to="/auth" className="hidden sm:inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-xl text-white bg-brand-500 hover:bg-brand-600 hover:scale-[1.02] shadow-md shadow-brand-500/20 active:scale-95 transition-all duration-150">
                Connexion
              </Link>
            )}

            {/* Mobile menu button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button" 
              className="md:hidden p-2 text-gray-500 dark:text-white hover:text-brand-500 dark:hover:text-white focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div id="mobile-menu" className="md:hidden border-t border-gray-100 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-3 space-y-2">
          <Link 
            to="/" 
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2 rounded-lg text-base font-medium ${location.pathname === '/' ? 'text-brand-500 bg-brand-50/50' : 'text-gray-600 dark:text-white hover:text-brand-500 dark:hover:text-white'}`}
          >
            Accueil
          </Link>
          <Link 
            to="/restaurants" 
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2 rounded-lg text-base font-medium ${location.pathname === '/restaurants' ? 'text-brand-500 bg-brand-50/50' : 'text-gray-600 dark:text-white hover:text-brand-500 dark:hover:text-white'}`}
          >
            Restaurants
          </Link>
          <Link 
            to={user ? "/profile" : "/auth"}
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2 rounded-lg text-base font-medium ${(location.pathname === '/auth' || location.pathname === '/profile') ? 'text-brand-500 bg-brand-50/50' : 'text-gray-600 dark:text-white hover:text-brand-500 dark:hover:text-white'}`}
          >
            {user ? "Mon profil" : "Mon compte"}
          </Link>
          <hr className="border-gray-100 dark:border-slate-800 my-2" />
          {user?.role === 'restaurant' && (
            <Link 
              to="/dashboard-restaurant" 
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-lg text-sm font-medium ${location.pathname === '/dashboard-restaurant' ? 'text-brand-500 bg-brand-50/50' : 'text-gray-500 dark:text-white hover:text-brand-500 dark:hover:text-white'}`}
            >
              🍴 Dashboard Gérant
            </Link>
          )}
          {user?.role === 'livreur' && (
            <Link 
              to="/dashboard-livreur" 
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-lg text-sm font-medium ${location.pathname === '/dashboard-livreur' ? 'text-brand-500 bg-brand-50/50' : 'text-gray-500 dark:text-white hover:text-brand-500 dark:hover:text-white'}`}
            >
              🛵 Dashboard Livreur
            </Link>
          )}
          {user?.role === 'admin' && (
            <Link 
              to="/admin/restaurants" 
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-lg text-sm font-medium ${location.pathname.startsWith('/admin') ? 'text-purple-600 dark:text-white bg-purple-50/50' : 'text-purple-500 dark:text-white hover:text-purple-700 dark:hover:text-white'}`}
            >
              🛡️ Admin
            </Link>
          )}

          {user ? (
            <div className="pt-2 border-t border-gray-50 dark:border-slate-800">
              <Link to="/profile" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2">
                <p className="text-sm font-bold text-gray-700 dark:text-white">{user.name}</p>
                <p className="text-xs text-brand-500 uppercase font-black">{user.role}</p>
              </Link>
              <button 
                onClick={() => {
                  logout();
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-center px-4 py-2.5 text-base font-medium rounded-xl text-red-600 bg-red-50 hover:bg-red-100 dark:text-white dark:bg-red-950/50 dark:hover:bg-red-950"
              >
                Déconnexion
              </button>
            </div>
          ) : (
            <Link 
              to="/auth" 
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center px-4 py-2.5 text-base font-medium rounded-xl text-white bg-brand-500 hover:bg-brand-600 shadow-md"
            >
              Connexion
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
