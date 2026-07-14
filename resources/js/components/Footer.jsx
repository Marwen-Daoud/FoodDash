import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 border-t border-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          {/* Brand and Info */}
          <div className="text-center md:text-left space-y-3">
            <span className="text-2xl font-extrabold tracking-tight text-white">
              Food<span className="text-brand-500">Dash</span>
            </span>
            <p className="text-xs text-gray-500 max-w-sm">
              La plateforme de livraison de repas tunisienne rapide et fiable. Les meilleurs plats de Tunis directement chez vous.
            </p>
          </div>

          {/* Fast Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm font-medium">
            <Link to="/" className="hover:text-brand-500 transition-colors">Accueil</Link>
            <a href="/#restaurants" className="hover:text-brand-500 transition-colors">Restaurants</a>
            <Link to="/auth" className="hover:text-brand-500 transition-colors">Créer un compte</Link>
            <Link to="/dashboard-restaurant" className="hover:text-brand-500 transition-colors">Gérant Resto</Link>
            <Link to="/dashboard-livreur" className="hover:text-brand-500 transition-colors">Livreurs</Link>
          </div>

          {/* Copyright */}
          <div className="text-xs text-gray-600 text-center md:text-right">
            <p>&copy; 2026 FoodDash. Tous droits réservés.</p>
            <p className="mt-1">Fait avec 🧡 pour la Tunisie.</p>
          </div>

        </div>
      </div>
    </footer>
  );
}
