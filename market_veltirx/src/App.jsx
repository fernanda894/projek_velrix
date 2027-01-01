import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MarketProvider } from './context/MarketContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import SellAssetModal from './components/SellAssetModal';
import TeamLoginModal from './components/TeamLoginModal';
import QuickViewModal from './components/QuickViewModal';
import Toast from './components/Toast';
import ExplorePage from './pages/ExplorePage';
import AssetDetailPage from './pages/AssetDetailPage';
import CollectionPage from './pages/CollectionPage';
import CreatorHubPage from './pages/CreatorHubPage';

export default function App() {
  return (
    <BrowserRouter>
      <MarketProvider>
        <div className="min-h-screen flex flex-col bg-white text-slate-900">
          <Navbar />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<ExplorePage />} />
              <Route path="/aset/:slug" element={<AssetDetailPage />} />
              <Route path="/koleksi" element={<CollectionPage />} />
              <Route path="/kreator" element={<CreatorHubPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
          <Footer />
        </div>
        <CartDrawer />
        <WishlistDrawer />
        <SellAssetModal />
        <TeamLoginModal />
        <QuickViewModal />
        <Toast />
      </MarketProvider>
    </BrowserRouter>
  );
}
