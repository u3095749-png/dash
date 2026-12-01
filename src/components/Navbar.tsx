import React, { useEffect, useState } from 'react';
import { useShop, ViewTab } from '../context/ShopContext';
import { Search, Heart, ShoppingBag, User, Menu, X, ShieldCheck } from 'lucide-react';

export default function Navbar() {
  const { 
    activeTab, 
    setActiveTab, 
    cartCount, 
    wishlist, 
    setIsCartOpen, 
    setIsSearchOpen
  } = useShop();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 8);

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  const handleNav = (tab: ViewTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Shipping Bar */}
      <div className="overflow-hidden bg-[#082B59] py-2 text-xs text-white" aria-label="Store announcements">
        <span className="sr-only">
          Timeless Elegance, Crafted For You. Official Authorized Dealer. Swiss & Japanese Horology.
        </span>
        <div className="navbar-announcement-track" aria-hidden="true">
          {[0, 1].map((copy) => (
            <div className="navbar-announcement-group" key={copy}>
              <div className="flex shrink-0 items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-white/80" />
                <span>Timeless Elegance, Crafted For You</span>
              </div>
              <div className="hidden shrink-0 items-center gap-3 text-white/75 sm:flex">
                <span>Official Authorized Dealer</span>
                <span>·</span>
                <span>Swiss &amp; Japanese Horology</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Top Bar Contract */}
      <header className={`sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur-md transition-shadow duration-200 ${isScrolled ? 'shadow-md shadow-[#082B59]/10' : ''}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-5 sm:px-6 lg:px-8">
          
          {/* Zone 1: Brand Wordmark */}
          <button 
            onClick={() => handleNav('home')}
            className="flex min-h-[44px] shrink-0 items-center gap-1.5 text-left text-[#082B59] transition-colors hover:text-[#1264D8] sm:gap-2"
          >
            <span className="font-sans text-lg font-extrabold tracking-widest sm:text-2xl max-[380px]:text-base">Elegant Style</span>
            <span className="rounded border border-[#1264D8]/30 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-[#1264D8] max-[380px]:hidden">LUXURY</span>
          </button>

          {/* Zone 2: Navigation Links */}
          <nav aria-label="Main Navigation" className="hidden items-center gap-5 text-sm font-medium text-slate-700 xl:flex 2xl:gap-8">
            <button 
              onClick={() => handleNav('home')} 
              aria-current={activeTab === 'home' ? 'page' : undefined}
              className={`hover:text-[#1264D8] transition-colors whitespace-nowrap shrink-0 min-h-[44px] flex items-center ${activeTab === 'home' ? 'text-[#1264D8] font-semibold border-b-2 border-[#1264D8]' : ''}`}
            >
              Home
            </button>
            <button 
              onClick={() => handleNav('shop')} 
              aria-current={activeTab === 'shop' ? 'page' : undefined}
              className={`hover:text-[#1264D8] transition-colors whitespace-nowrap shrink-0 min-h-[44px] flex items-center ${activeTab === 'shop' ? 'text-[#1264D8] font-semibold border-b-2 border-[#1264D8]' : ''}`}
            >
              Exclusive Collection
            </button>
            <button 
              onClick={() => handleNav('brands')} 
              aria-current={activeTab === 'brands' ? 'page' : undefined}
              className={`hover:text-[#1264D8] transition-colors whitespace-nowrap shrink-0 min-h-[44px] flex items-center ${activeTab === 'brands' ? 'text-[#1264D8] font-semibold border-b-2 border-[#1264D8]' : ''}`}
            >
              About Us
            </button>
            <button 
              onClick={() => handleNav('about')} 
              aria-current={activeTab === 'about' ? 'page' : undefined}
              className={`hover:text-[#1264D8] transition-colors whitespace-nowrap shrink-0 min-h-[44px] flex items-center ${activeTab === 'about' ? 'text-[#1264D8] font-semibold border-b-2 border-[#1264D8]' : ''}`}
            >
              Timeless Craft
            </button>
            <button 
              onClick={() => handleNav('faq')} 
              aria-current={activeTab === 'faq' ? 'page' : undefined}
              className={`hover:text-[#1264D8] transition-colors whitespace-nowrap shrink-0 min-h-[44px] flex items-center ${activeTab === 'faq' ? 'text-[#1264D8] font-semibold border-b-2 border-[#1264D8]' : ''}`}
            >
              Timeless
            </button>
            <button 
              onClick={() => handleNav('contact')} 
              aria-current={activeTab === 'contact' ? 'page' : undefined}
              className={`hover:text-[#1264D8] transition-colors whitespace-nowrap shrink-0 min-h-[44px] flex items-center ${activeTab === 'contact' ? 'text-[#1264D8] font-semibold border-b-2 border-[#1264D8]' : ''}`}
            >
              Contact
            </button>
          </nav>

          {/* Zone 3: Actions */}
          <div className="flex shrink-0 items-center gap-0 sm:gap-2 lg:gap-3">
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full p-2.5 text-slate-700 transition-colors hover:bg-[#EEF6FF] hover:text-[#1264D8]"
              aria-label="Open Search Dialog"
            >
              <Search className="w-5 h-5" aria-hidden="true" />
            </button>

            <button 
              onClick={() => handleNav('wishlist')}
              className="relative hidden p-2.5 text-slate-700 hover:text-[#1264D8] hover:bg-[#EEF6FF] rounded-full transition-colors min-h-[44px] min-w-[44px] sm:flex items-center justify-center"
            >
              <Heart className="w-5 h-5" aria-hidden="true" />
              <span className="sr-only">Wishlist, {wishlist.length} saved items</span>
              {wishlist.length > 0 && (
                <span aria-hidden="true" className="absolute top-1 right-1 bg-[#1264D8] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 text-[#082B59] hover:text-[#1264D8] hover:bg-[#EEF6FF] rounded-full transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              <span className="sr-only">Shopping Cart, {cartCount} items</span>
              {cartCount > 0 && (
                <span aria-hidden="true" className="absolute top-1 right-1 bg-[#1264D8] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center shadow-xs">
                  {cartCount}
                </span>
              )}
            </button>

            <button 
              onClick={() => handleNav('account')}
              aria-label="User Account and Orders"
              className="hidden sm:flex items-center gap-1.5 py-2 px-3 text-xs font-semibold text-[#082B59] bg-[#EEF6FF] border border-[#1264D8]/20 rounded-lg hover:bg-[#1264D8] hover:text-white transition-colors min-h-[44px]"
            >
              <User className="w-4 h-4" aria-hidden="true" />
              <span>Account</span>
            </button>

            {/* Mobile menu trigger */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle Navigation Menu"
              className="flex min-h-[44px] min-w-[44px] items-center justify-center p-2.5 text-slate-700 hover:text-[#1264D8] xl:hidden"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="mobile-menu-enter border-b border-slate-200 bg-white px-6 py-4 shadow-lg xl:hidden">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2 text-sm font-medium text-slate-700">
              <button onClick={() => handleNav('home')} className="text-left py-2.5 min-h-[44px] hover:text-[#1264D8]">Home</button>
              <button onClick={() => handleNav('shop')} className="text-left py-2.5 min-h-[44px] hover:text-[#1264D8]">Exclusive Collection</button>
              <button onClick={() => handleNav('brands')} className="text-left py-2.5 min-h-[44px] hover:text-[#1264D8]">About Us</button>
              <button onClick={() => handleNav('wishlist')} className="text-left py-2.5 min-h-[44px] hover:text-[#1264D8]">Wishlist ({wishlist.length})</button>
              <button onClick={() => handleNav('account')} className="text-left py-2.5 min-h-[44px] hover:text-[#1264D8]">My Profile & Orders</button>
              <button onClick={() => handleNav('about')} className="text-left py-2.5 min-h-[44px] hover:text-[#1264D8]">About Craftsmanship</button>
              <button onClick={() => handleNav('faq')} className="text-left py-2.5 min-h-[44px] hover:text-[#1264D8]">FAQ</button>
              <button onClick={() => handleNav('contact')} className="text-left py-2.5 min-h-[44px] hover:text-[#1264D8]">Contact Us</button>
            </nav>
          </div>
        )}
      </header>
      <style>{`
        .navbar-announcement-track {
          display: flex;
          width: max-content;
          animation: navbar-announcement-scroll 28s linear infinite;
        }

        .navbar-announcement-group {
          box-sizing: border-box;
          display: flex;
          min-width: 100vw;
          flex: 0 0 auto;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
          padding: 0 1.5rem;
        }

        @keyframes navbar-announcement-scroll {
          to { transform: translateX(-50%); }
        }

        @media (prefers-reduced-motion: reduce) {
          .navbar-announcement-track { animation: none; }
        }
      `}</style>
    </>
  );
}








