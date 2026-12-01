import React, { Suspense, lazy, useEffect, useState } from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Fast Loading Primary View
import HomeView from './views/HomeView';

// Code-split Secondary Views for Performance & TBT reduction
const ShopView = lazy(() => import('./views/ShopView'));
const BrandsView = lazy(() => import('./views/BrandsView'));
const BrandDetailView = lazy(() => import('./views/BrandDetailView'));
const ProductDetailView = lazy(() => import('./views/ProductDetailView'));
const WishlistView = lazy(() => import('./views/WishlistView'));
const CheckoutView = lazy(() => import('./views/CheckoutView'));
const OrderConfirmationView = lazy(() => import('./views/OrderConfirmationView'));
const AboutView = lazy(() => import('./views/AboutView'));
const ContactView = lazy(() => import('./views/ContactView'));
const FaqView = lazy(() => import('./views/FaqView'));
const AccountView = lazy(() => import('./views/AccountView'));
const CartDrawer = lazy(() => import('./components/CartDrawer'));
const SearchModal = lazy(() => import('./components/SearchModal'));

function PageLoader() {
  return (
    <div className="min-h-[500px] flex flex-col items-center justify-center p-12 text-[#082B59]">
      <div className="w-10 h-10 border-3 border-[#1264D8] border-t-transparent rounded-full animate-spin mb-4" />
      <span className="text-xs font-semibold tracking-wider uppercase">Loading Chronos Vault...</span>
    </div>
  );
}

function MainContent() {
  const { activeTab, isCartOpen, isSearchOpen } = useShop();
  const [overlaysLoaded, setOverlaysLoaded] = useState(false);

  useEffect(() => {
    if (isCartOpen || isSearchOpen) setOverlaysLoaded(true);
  }, [isCartOpen, isSearchOpen]);

  const renderView = () => {
    switch (activeTab) {
      case 'home':
        return <HomeView />;
      case 'shop':
        return (
          <Suspense fallback={<PageLoader />}>
            <ShopView />
          </Suspense>
        );
      case 'brands':
        return (
          <Suspense fallback={<PageLoader />}>
            <BrandsView />
          </Suspense>
        );
      case 'brand-detail':
        return (
          <Suspense fallback={<PageLoader />}>
            <BrandDetailView />
          </Suspense>
        );
      case 'product-detail':
        return (
          <Suspense fallback={<PageLoader />}>
            <ProductDetailView />
          </Suspense>
        );
      case 'wishlist':
        return (
          <Suspense fallback={<PageLoader />}>
            <WishlistView />
          </Suspense>
        );
      case 'checkout':
        return (
          <Suspense fallback={<PageLoader />}>
            <CheckoutView />
          </Suspense>
        );
      case 'confirmation':
        return (
          <Suspense fallback={<PageLoader />}>
            <OrderConfirmationView />
          </Suspense>
        );
      case 'about':
        return (
          <Suspense fallback={<PageLoader />}>
            <AboutView />
          </Suspense>
        );
      case 'contact':
        return (
          <Suspense fallback={<PageLoader />}>
            <ContactView />
          </Suspense>
        );
      case 'faq':
        return (
          <Suspense fallback={<PageLoader />}>
            <FaqView />
          </Suspense>
        );
      case 'account':
        return (
          <Suspense fallback={<PageLoader />}>
            <AccountView />
          </Suspense>
        );
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-white font-sans text-slate-900 selection:bg-[#1264D8] selection:text-white">
      <div>
        <Navbar />
        <main className="transition-all duration-300">
          {renderView()}
        </main>
      </div>

      <Footer />

      {/* Global Overlays */}
      {overlaysLoaded && (
        <Suspense fallback={null}>
          <CartDrawer />
          <SearchModal />
        </Suspense>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ShopProvider>
      <MainContent />
    </ShopProvider>
  );
}
