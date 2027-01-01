import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  clearAuthToken,
  getAuthToken,
  marketApi,
  setAuthToken,
} from '../services/api';

const MarketContext = createContext(null);

export function MarketProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('veltrix_market_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [wishlistIds, setWishlistIds] = useState([]);
  const [collectionIds, setCollectionIds] = useState([]);
  const [apiConnected, setApiConnected] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSellModalOpen, setIsSellModalOpenState] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [teamMember, setTeamMember] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [quickViewAsset, setQuickViewAsset] = useState(null);
  const [catalogVersion, setCatalogVersion] = useState(0);
  const [toast, setToast] = useState(null);

  const isTeamMember = Boolean(teamMember);

  const showToast = useCallback((message, tone = 'default') => {
    setToast({ id: Date.now(), message, tone });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    try {
      localStorage.setItem('veltrix_market_cart', JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  // Verifikasi sesi Tim Veltrix Studio saat halaman dimuat
  useEffect(() => {
    let active = true;
    const token = getAuthToken();
    if (!token) {
      setAuthChecked(true);
      return undefined;
    }

    marketApi
      .getMe()
      .then((res) => {
        if (active && res?.authenticated && res.member) {
          setTeamMember(res.member);
        }
      })
      .catch(() => {
        clearAuthToken();
        if (active) setTeamMember(null);
      })
      .finally(() => {
        if (active) setAuthChecked(true);
      });

    return () => {
      active = false;
    };
  }, []);

  const refreshUserState = useCallback(async () => {
    try {
      const [wishRes, colRes] = await Promise.all([
        marketApi.getWishlist(),
        marketApi.getCollection(),
      ]);
      setWishlistIds(wishRes.ids || []);
      setCollectionIds(colRes.ids || []);
      setApiConnected(true);
    } catch {
      setApiConnected(false);
    }
  }, []);

  useEffect(() => {
    refreshUserState();
  }, [refreshUserState]);

  const setIsSellModalOpen = useCallback(
    (nextOpen) => {
      if (nextOpen && !teamMember) {
        showToast('Khusus anggota Tim Veltrix Studio. Silakan login terlebih dahulu.', 'error');
        setIsLoginModalOpen(true);
        return;
      }
      setIsSellModalOpenState(Boolean(nextOpen));
    },
    [teamMember, showToast]
  );

  const loginTeam = useCallback(
    async ({ identifier, passcode }) => {
      const res = await marketApi.loginTeam({ identifier, passcode });
      setAuthToken(res.token);
      setTeamMember(res.member);
      setIsLoginModalOpen(false);
      showToast(`Selamat datang kembali, ${res.member.name} (Tim Veltrix Studio).`, 'success');
      return res.member;
    },
    [showToast]
  );

  const logoutTeam = useCallback(async () => {
    try {
      await marketApi.logoutTeam();
    } catch {
      // Tetap lanjut bersihkan sesi lokal
    }
    clearAuthToken();
    setTeamMember(null);
    setIsSellModalOpenState(false);
    showToast('Sesi Tim Veltrix Studio telah keluar.', 'default');
  }, [showToast]);

  const addToCart = useCallback(
    (asset) => {
      if (collectionIds.includes(asset.id)) {
        showToast(`"${asset.title}" sudah ada di Koleksi Saya.`, 'info');
        return;
      }
      setCart((prev) => {
        if (prev.some((item) => item.id === asset.id)) {
          showToast(`"${asset.title}" sudah ada di keranjang.`, 'info');
          return prev;
        }
        showToast(`"${asset.title}" ditambahkan ke keranjang.`, 'success');
        return [...prev, asset];
      });
    },
    [collectionIds, showToast]
  );

  const removeFromCart = useCallback((assetId) => {
    setCart((prev) => prev.filter((item) => item.id !== assetId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const handleToggleWishlist = useCallback(
    async (asset) => {
      const assetId = typeof asset === 'string' ? asset : asset.id;
      const title = typeof asset === 'string' ? 'Aset' : asset.title;
      try {
        const res = await marketApi.toggleWishlist(assetId);
        setWishlistIds(res.ids || []);
        showToast(
          res.wishlisted
            ? `"${title}" disimpan ke wishlist.`
            : `"${title}" dihapus dari wishlist.`,
          'default'
        );
      } catch (err) {
        showToast(err.message || 'Gagal memperbarui wishlist.', 'error');
      }
    },
    [showToast]
  );

  const handleCheckout = useCallback(
    async ({ buyerName, buyerEmail, paymentMethod, customItems = null }) => {
      const items = customItems || cart;
      const assetIds = items.map((item) => item.id);
      const res = await marketApi.createOrder({
        assetIds,
        buyerName,
        buyerEmail,
        paymentMethod,
      });
      setCollectionIds(res.collectionIds || []);
      if (!customItems) {
        setCart([]);
      } else {
        setCart((prev) => prev.filter((item) => !assetIds.includes(item.id)));
      }
      setCatalogVersion((v) => v + 1);
      showToast(`Pesanan ${res.order.orderCode} berhasil! Aset masuk ke Koleksi Saya.`, 'success');
      return res.order;
    },
    [cart, showToast]
  );

  const claimFreeAsset = useCallback(
    async (asset) => {
      if (collectionIds.includes(asset.id)) {
        window.open(marketApi.getDownloadUrl(asset.slug), '_blank');
        return;
      }
      await handleCheckout({
        buyerName: teamMember?.name || 'Pengguna Veltrix Market',
        buyerEmail: teamMember?.email || 'guest@veltrixmarket.id',
        paymentMethod: 'Gratis (Klaim Instan)',
        customItems: [asset],
      });
      window.open(marketApi.getDownloadUrl(asset.slug), '_blank');
    },
    [collectionIds, handleCheckout, teamMember]
  );

  const notifyCatalogChanged = useCallback(() => {
    setCatalogVersion((v) => v + 1);
    refreshUserState();
  }, [refreshUserState]);

  const value = {
    cart,
    cartCount: cart.length,
    cartTotal: cart.reduce((sum, item) => sum + (item.isFree ? 0 : item.price || 0), 0),
    wishlistIds,
    collectionIds,
    apiConnected,
    teamMember,
    isTeamMember,
    authChecked,
    isCartOpen,
    setIsCartOpen,
    isWishlistOpen,
    setIsWishlistOpen,
    isSellModalOpen,
    setIsSellModalOpen,
    isLoginModalOpen,
    setIsLoginModalOpen,
    loginTeam,
    logoutTeam,
    quickViewAsset,
    setQuickViewAsset,
    catalogVersion,
    toast,
    showToast,
    addToCart,
    removeFromCart,
    clearCart,
    handleToggleWishlist,
    handleCheckout,
    claimFreeAsset,
    refreshUserState,
    notifyCatalogChanged,
  };

  return <MarketContext.Provider value={value}>{children}</MarketContext.Provider>;
}

export function useMarket() {
  const ctx = useContext(MarketContext);
  if (!ctx) throw new Error('useMarket must be used within MarketProvider');
  return ctx;
}
