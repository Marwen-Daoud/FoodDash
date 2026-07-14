import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Restaurants from './pages/Restaurants';
import Restaurant from './pages/Restaurant';
import Panier from './pages/Panier';
import Suivi from './pages/Suivi';
import Auth from './pages/Auth';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';
import DashboardRestaurant from './pages/DashboardRestaurant';
import DashboardLivreur from './pages/DashboardLivreur';

function MainAppLayout() {
  const location = useLocation();
  
  // Conditionally hide Nav/Footer on dashboards
  const showNavAndFooter = !location.pathname.startsWith('/dashboard-');

  return (
    <div className="min-h-screen flex flex-col justify-between">
      {showNavAndFooter && <Navbar />}
      <div className="flex-grow flex flex-col">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/restaurants" element={<Restaurants />} />
          <Route path="/restaurant/:id" element={<Restaurant />} />
          <Route path="/restaurant" element={<Restaurant />} />
          <Route path="/panier" element={<Panier />} />
          <Route path="/suivi" element={<Suivi />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/admin/restaurants" element={<AdminDashboard />} />
          <Route path="/dashboard-restaurant" element={<DashboardRestaurant />} />
          <Route path="/dashboard-livreur" element={<DashboardLivreur />} />
        </Routes>
      </div>
      {showNavAndFooter && <Footer />}
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <MainAppLayout />
      </BrowserRouter>
    </AppProvider>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
