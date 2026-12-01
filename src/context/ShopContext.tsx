import React, { createContext, useContext, useState, useCallback } from 'react';
import { Product, PRODUCTS } from '../data/products';

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}

export interface OrderReceipt {
  orderId: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  shippingInfo: {
    fullName: string;
    email: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
    paymentMethod: string;
  };
}

export type ViewTab = 
  | 'home' 
  | 'shop' 
  | 'brands' 
  | 'brand-detail' 
  | 'product-detail' 
  | 'cart' 
  | 'wishlist' 
  | 'checkout' 
  | 'confirmation' 
  | 'about' 
  | 'contact' 
  | 'faq' 
  | 'account';

interface ShopContextType {
  activeTab: ViewTab;
  setActiveTab: (tab: ViewTab) => void;
  selectedBrandId: string | null;
  setSelectedBrandId: (brandId: string | null) => void;
  selectedProductId: string | null;
  setSelectedProductId: (productId: string | null) => void;
  
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, selectedColor?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;

  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  recentlyViewed: string[];
  addRecentlyViewed: (productId: string) => void;

  orders: OrderReceipt[];
  addOrder: (order: OrderReceipt) => void;
  lastOrder: OrderReceipt | null;

  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  categoryFilter: string;
  setCategoryFilter: (cat: string) => void;
  brandFilter: string;
  setBrandFilter: (brand: string) => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'popularity' | 'newest';
  setSortBy: (sort: 'featured' | 'price-asc' | 'price-desc' | 'popularity' | 'newest') => void;

  appliedCoupon: { code: string; discountPercent: number } | null;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;

  navigateToProduct: (productId: string) => void;
  navigateToBrand: (brandNameOrId: string) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

const safeGetStorage = <P,>(key: string, fallback: P): P=> {
  if (typeof window === 'undefined') return fallback;
  try {
    const saved = localStorage.getItem(key);
    return saved ? (JSON.parse(saved) as P) : fallback;
  } catch {
    return fallback;
  }
};

const safeSetStorage = (key: string, val: unknown) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {}
};

const DEFAULT_CART: CartItem[] = [{ product: PRODUCTS[0], quantity: 1 }];
const DEFAULT_WISHLIST: string[] = ["chronos-patek-calatrava"];
const DEFAULT_RECENTLY_VIEWED: string[] = ["chronos-rolex-sub", "chronos-patek-nautilus"];

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<ViewTab>('home');
  const [selectedBrandId, setSelectedBrandId] = useState<string | null>(null);
  const [selectedProductId, setSelectedProductId] = useState<string | null>("chronos-rolex-sub");

  // Lazy initialization from localStorage: runs ONCE on client mount, 0 re-renders
  const [cart, setCart] = useState<CartItem[]>(() => safeGetStorage('chronos_cart', DEFAULT_CART));
  const [wishlist, setWishlist] = useState<string[]>(() => safeGetStorage('chronos_wishlist', DEFAULT_WISHLIST));
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() => safeGetStorage('chronos_recently_viewed', DEFAULT_RECENTLY_VIEWED));
  const [orders, setOrders] = useState<OrderReceipt[]>(() => safeGetStorage('chronos_orders', []));

  const [lastOrder, setLastOrder] = useState<OrderReceipt | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [brandFilter, setBrandFilter] = useState('All');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 60000]);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'popularity' | 'newest'>('featured');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discountPercent: number } | null>(null);

  const addToCart = useCallback((product: Product, quantity = 1, selectedColor?: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      let updated: CartItem[];
      if (existing) {
        updated = prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        updated = [...prev, { product, quantity, selectedColor: selectedColor || product.colors[0]?.name }];
      }
      safeSetStorage('chronos_cart', updated);
      return updated;
    });
    setIsCartOpen(true);
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart(prev => {
      const updated = prev.filter(item => item.product.id !== productId);
      safeSetStorage('chronos_cart', updated);
      return updated;
    });
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => {
      const updated = prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      );
      safeSetStorage('chronos_cart', updated);
      return updated;
    });
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setCart([]);
    safeSetStorage('chronos_cart', []);
  }, []);

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist(prev => {
      const updated = prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId];
      safeSetStorage('chronos_wishlist', updated);
      return updated;
    });
  }, []);

  const isInWishlist = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  const addRecentlyViewed = useCallback((productId: string) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(id => id !== productId);
      const updated = [productId, ...filtered].slice(0, 8);
      safeSetStorage('chronos_recently_viewed', updated);
      return updated;
    });
  }, []);

  const addOrder = useCallback((order: OrderReceipt) => {
    setOrders(prev => {
      const updated = [order, ...prev];
      safeSetStorage('chronos_orders', updated);
      return updated;
    });
    setLastOrder(order);
    clearCart();
    setActiveTab('confirmation');
  }, [clearCart]);

  const applyCoupon = useCallback((code: string) => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'LUXURY10') {
      setAppliedCoupon({ code: 'LUXURY10', discountPercent: 10 });
      return true;
    }
    if (cleanCode === 'CHRONOS20') {
      setAppliedCoupon({ code: 'CHRONOS20', discountPercent: 20 });
      return true;
    }
    return false;
  }, []);

  const removeCoupon = useCallback(() => setAppliedCoupon(null), []);

  const navigateToProduct = useCallback((productId: string) => {
    setSelectedProductId(productId);
    addRecentlyViewed(productId);
    setActiveTab('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [addRecentlyViewed]);

  const navigateToBrand = useCallback((brandNameOrId: string) => {
    setSelectedBrandId(brandNameOrId);
    setBrandFilter(brandNameOrId);
    setActiveTab('brand-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <ShopContext.Provider value={{
      activeTab,
      setActiveTab,
      selectedBrandId,
      setSelectedBrandId,
      selectedProductId,
      setSelectedProductId,
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartTotal,
      cartCount,
      wishlist,
      toggleWishlist,
      isInWishlist,
      recentlyViewed,
      addRecentlyViewed,
      orders,
      addOrder,
      lastOrder,
      isCartOpen,
      setIsCartOpen,
      isSearchOpen,
      setIsSearchOpen,
      searchQuery,
      setSearchQuery,
      categoryFilter,
      setCategoryFilter,
      brandFilter,
      setBrandFilter,
      priceRange,
      setPriceRange,
      sortBy,
      setSortBy,
      appliedCoupon,
      applyCoupon,
      removeCoupon,
      navigateToProduct,
      navigateToBrand
    }}>
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) throw new Error('useShop must be used within ShopProvider');
  return context;
};
