import React from 'react';
import { useShop } from '../context/ShopContext';
import { BRANDS, PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';
import { ArrowLeft, MapPin, Calendar } from 'lucide-react';

export default function BrandDetailView() {
  const { selectedBrandId, setActiveTab } = useShop();

  const brand = BRANDS.find(b => b.name.toLowerCase() === selectedBrandId?.toLowerCase()) || BRANDS[0];
  const brandProducts = PRODUCTS.filter(p => p.brand.toLowerCase() === brand.name.toLowerCase());

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      {/* Back Button */}
      <button 
        onClick={() => { setActiveTab('brands'); window.scrollTo(0,0); }}
        aria-label="Back to all watch brands directory"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-[#1264D8] transition-colors min-h-[44px]"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Back to All Watch Brands</span>
      </button>

      {/* Brand Header Banner */}
      <section aria-label={`${brand.name} Brand Overview`} className={`bg-gradient-to-r ${brand.bannerColor} text-white rounded-3xl p-8 lg:p-12 shadow-xl space-y-4`}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-blue-200">AUTHORIZATION CERTIFIED</span>
            <h1 className="text-4xl font-black tracking-tight text-white mt-1 font-sans">{brand.name}</h1>
            <p className="text-sm text-blue-100 italic mt-1">"{brand.tagline}"</p>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/20">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-blue-200" aria-hidden="true" />
              {brand.origin}
            </span>
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-blue-200" aria-hidden="true" />
              Est. {brand.established}
            </span>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-100 leading-relaxed max-w-3xl pt-2 border-t border-white/10">
          {brand.description}
        </p>
      </section>

      {/* Brand Products Section */}
      <section aria-label={`${brand.name} Products Vault`} className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h2 className="text-2xl font-extrabold text-[#082B59]">{brand.name} Timepiece Vault</h2>
          <span className="text-xs font-bold text-slate-600">{brandProducts.length} Models Available</span>
        </div>

        {brandProducts.length === 0 ? (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-12 text-center text-slate-600">
            <p className="text-base font-bold text-[#082B59]">Currently restocking {brand.name} inventory</p>
            <p className="text-xs mt-1">New reference numbers arrive weekly directly from manufacture in {brand.origin}.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {brandProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
