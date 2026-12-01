import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { BRANDS } from '../data/products';
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube, Twitter, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Footer() {
  const { setActiveTab, navigateToBrand } = useShop();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-[#082B59] text-white pt-16 pb-8 border-t border-blue-900">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-blue-900/60">
        
        {/* Brand & Newsletter Column */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-extrabold tracking-widest">CHRONOS</span>
            <span className="text-[10px] uppercase font-semibold text-blue-300 tracking-widest border border-blue-300 px-1.5 py-0.5 rounded">LUXURY</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
            Curators of fine international horology. Authorized purveyors of iconic Swiss and Japanese luxury timepieces crafted for generations.
          </p>

          {/* Newsletter subscription form */}
          <div className="pt-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-2">Subscribe to Private Collector Releases</h2>
            {subscribed ? (
              <div className="flex items-center gap-2 bg-emerald-950/80 border border-emerald-500 text-emerald-300 text-xs p-3 rounded-xl">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>Thank you! You are now subscribed to exclusive horology drops.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2 max-w-md">
                <input 
                  type="email" 
                  placeholder="Enter your email address..."
                  aria-label="Email address for private collector releases newsletter"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-slate-900/80 border border-slate-700 text-white text-xs rounded-xl px-3.5 py-2.5 flex-1 focus:outline-none focus:border-[#1264D8] min-h-[44px]"
                />
                <button 
                  type="submit" 
                  className="bg-[#1264D8] hover:bg-blue-600 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors flex items-center gap-1 shrink-0 min-h-[44px]"
                >
                  <span>Join</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Watch Brands Directory */}
        <div className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-blue-300">Luxury Brands</h2>
          <ul className="space-y-2 text-xs text-slate-300">
            {BRANDS.slice(0, 6).map(brand => (
              <li key={brand.id}>
                <button 
                  onClick={() => navigateToBrand(brand.name)}
                  aria-label={`View ${brand.name} collection`}
                  className="hover:text-white transition-colors text-left py-1"
                >
                  {brand.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* E-Commerce Links */}
        <div className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-blue-300">Customer Care</h2>
          <ul className="space-y-2 text-xs text-slate-300">
            <li><button onClick={() => { setActiveTab('shop'); window.scrollTo(0,0); }} aria-label="Shop All Timepieces" className="hover:text-white py-1">Shop All Timepieces</button></li>
            <li><button onClick={() => { setActiveTab('brands'); window.scrollTo(0,0); }} aria-label="Brand Collections" className="hover:text-white py-1">Brand Collections</button></li>
            <li><button onClick={() => { setActiveTab('wishlist'); window.scrollTo(0,0); }} aria-label="Saved Wishlist" className="hover:text-white py-1">Saved Wishlist</button></li>
            <li><button onClick={() => { setActiveTab('account'); window.scrollTo(0,0); }} aria-label="Order Tracking & Receipts" className="hover:text-white py-1">Order Tracking & Receipts</button></li>
            <li><button onClick={() => { setActiveTab('faq'); window.scrollTo(0,0); }} aria-label="Authenticity & Returns FAQ" className="hover:text-white py-1">Authenticity & Returns</button></li>
            <li><button onClick={() => { setActiveTab('contact'); window.scrollTo(0,0); }} aria-label="Contact Boutique Appointments" className="hover:text-white py-1">Boutique Appointments</button></li>
          </ul>
        </div>

        {/* Boutique Contact */}
        <div className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-blue-300">Global Concierge</h2>
          <div className="space-y-2 text-xs text-slate-300">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#1264D8] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Rue du Rhône 42, 1204 Geneva, Switzerland</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#1264D8] shrink-0" aria-hidden="true" />
              <span>+41 22 819 9000</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#1264D8] shrink-0" aria-hidden="true" />
              <span>concierge@chronoswatches.com</span>
            </div>
          </div>

          <div className="flex gap-3 pt-2 text-slate-300">
            <a href="#instagram" aria-label="Chronos Instagram Page" className="hover:text-[#1264D8] transition-colors p-2 min-h-[44px] min-w-[44px] flex items-center justify-center"><Instagram className="w-4 h-4" aria-hidden="true" /></a>
            <a href="#facebook" aria-label="Chronos Facebook Page" className="hover:text-[#1264D8] transition-colors p-2 min-h-[44px] min-w-[44px] flex items-center justify-center"><Facebook className="w-4 h-4" aria-hidden="true" /></a>
            <a href="#youtube" aria-label="Chronos Youtube Channel" className="hover:text-[#1264D8] transition-colors p-2 min-h-[44px] min-w-[44px] flex items-center justify-center"><Youtube className="w-4 h-4" aria-hidden="true" /></a>
            <a href="#twitter" aria-label="Chronos Twitter Profile" className="hover:text-[#1264D8] transition-colors p-2 min-h-[44px] min-w-[44px] flex items-center justify-center"><Twitter className="w-4 h-4" aria-hidden="true" /></a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 gap-4">
        <div>
          © {new Date().getFullYear()} CHRONOS Luxury Watches SA. All rights reserved.
        </div>
        <div className="flex items-center gap-4">
          <span className="hover:text-slate-200 cursor-pointer">Privacy Policy</span>
          <span aria-hidden="true">·</span>
          <span className="hover:text-slate-200 cursor-pointer">Terms of Service</span>
          <span aria-hidden="true">·</span>
          <span className="hover:text-slate-200 cursor-pointer">Warranty Policy</span>
        </div>
      </div>
    </footer>
  );
}
