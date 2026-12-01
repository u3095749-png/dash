import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS, BRANDS } from '../data/products';
import ProductCard from '../components/ProductCard';
import { getResponsiveImageSrcSet } from '../lib/image';
import { ArrowRight, Shield, Award, Clock, Star, Sparkles, Check, ChevronRight } from 'lucide-react';

export default function HomeView() {
  const { setActiveTab, navigateToBrand } = useShop();
  const [activeTabSection, setActiveTabSection] = useState<'featured' | 'bestsellers' | 'new'>('featured');

  const featuredProducts = PRODUCTS.filter(p => p.isFeatured);
  const bestSellers = PRODUCTS.filter(p => p.isBestSeller);
  const newArrivals = PRODUCTS.filter(p => p.isNewArrival || p.discountPercentage > 10);

  const activeProducts = 
    activeTabSection === 'bestsellers' ? bestSellers :
    activeTabSection === 'new' ? newArrivals : featuredProducts;

  return (
    <div className="space-y-16 pb-16">
      
      {/* 1. HERO SECTION (LCP Element Optimized) */}
      <section className="relative min-h-[560px] lg:min-h-[640px] flex items-center bg-[#082B59] rounded-3xl overflow-hidden shadow-2xl text-white mx-4 lg:mx-0">
        {/* Hero Background Image */}
        <div className="absolute inset-0 z-0">
          <picture className="block h-full w-full">
            <img 
              src="src/assets/images/watch_seiko_presage_1794307430470.jpg" 
              alt="Luxury Chronograph Watch Hero Banner" 
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              width={1376}
              height={768}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center opacity-60 scale-105 motion-reduce:transform-none"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-r from-[#082B59] via-[#082B59]/80 to-transparent" />
        </div>

        {/* Hero Text & CTA */}
        <div className="relative z-10 max-w-7xl mx-auto px-8 lg:px-12 py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div
              className="hero-rise-in hero-rise-in-delay-1 inline-flex items-center gap-2 text-xs font-semibold text-[#1264D8] bg-white px-3.5 py-1.5 rounded-full shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#1264D8]" aria-hidden="true" />
              <span>THE 2026 HOROLOGY COLLECTION</span>
            </div>

            <h1 
              className="hero-rise-in hero-rise-in-delay-2 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white font-sans text-wrap-balance"
            >
              TIMELESS ELEGANCE, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-blue-400 to-blue-200">
                PERFECTLY CRAFTED
              </span>
            </h1>

            <p 
              className="hero-rise-in hero-rise-in-delay-3 text-sm sm:text-base text-slate-100 max-w-xl leading-relaxed"
            >
              Experience the pinnacle of Swiss and Japanese horology. Handcrafted precision movements, precious metals, and timeless aesthetics designed for the discerning collector.
            </p>

            <div 
              className="hero-rise-in hero-rise-in-delay-4 flex flex-wrap items-center gap-4 pt-2"
            >
              <button 
                onClick={() => { setActiveTab('shop'); window.scrollTo(0, 0); }}
                aria-label="Shop All Watches Collection"
                className="bg-[#1264D8] hover:bg-blue-600 text-white px-8 py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-blue-900/50 transition-all flex items-center gap-2 min-h-[44px]"
              >
                <span>Shop All Watches</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button 
                onClick={() => { setActiveTab('brands'); window.scrollTo(0, 0); }}
                className="bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-md px-7 py-3.5 rounded-xl font-semibold text-sm transition-all min-h-[44px]"
              >
                Explore Brands
              </button>
            </div>

            {/* Quick stats trust badges */}
            <div className="pt-8 flex items-center gap-4 sm:gap-8 border-t border-white/10 text-xs text-slate-200">
              <div>
                <div className="text-lg font-bold text-white font-mono">100%</div>
                <div>Authorized Authentic</div>
              </div>
              <div className="h-8 w-px bg-white/20" aria-hidden="true" />
              <div>
                <div className="text-lg font-bold text-white font-mono">5-Year</div>
                <div>Global Warranty</div>
              </div>
              <div className="h-8 w-px bg-white/20" aria-hidden="true" />
              <div>
                <div className="text-lg font-bold text-white font-mono">24/7</div>
                <div>Geneva Concierge</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BRAND LOGOS CAROUSEL / TICKER */}
      <section aria-label="Official Watch Brands" className="below-fold-brands max-w-7xl mx-auto px-6">
        <div className="text-center mb-6">
          <span className="text-xs uppercase font-bold tracking-widest text-[#1264D8]">OFFICIAL AUTHORIZED DISTRIBUTOR FOR WORLD CLASS BRANDS</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-3">
          {BRANDS.map(brand => (
            <button 
              key={brand.id}
              onClick={() => navigateToBrand(brand.name)}
              className="p-3 bg-slate-50 hover:bg-[#EEF6FF] border border-slate-200 hover:border-[#1264D8]/30 rounded-xl flex flex-col items-center justify-center transition-all group shadow-2xs min-h-[44px]"
            >
              <span className="text-xs font-black tracking-tighter text-[#082B59] group-hover:text-[#1264D8] font-sans">
                {brand.logoText}
              </span>
              <span className="text-[9px] text-slate-600 font-medium mt-0.5">{brand.origin.split(',')[1] || brand.origin}</span>
            </button>
          ))}
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS & FILTERING TABS */}
      <section aria-label="Curated Watches" className="below-fold-products max-w-7xl mx-auto px-6 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#082B59] tracking-tight">Curated Timepieces</h2>
            <p className="text-xs text-slate-600 mt-1">Hand-selected luxury models available for immediate insured delivery.</p>
          </div>

          {/* Segmented Filter Buttons */}
          <div role="group" aria-label="Filter curated watches" className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl shrink-0">
            <button 
              onClick={() => setActiveTabSection('featured')}
              aria-pressed={activeTabSection === 'featured'}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all min-h-[40px] ${
                activeTabSection === 'featured' 
                  ? 'bg-white text-[#082B59] shadow-xs' 
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              Featured Selection
            </button>
            <button 
              onClick={() => setActiveTabSection('bestsellers')}
              aria-pressed={activeTabSection === 'bestsellers'}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all min-h-[40px] ${
                activeTabSection === 'bestsellers' 
                  ? 'bg-white text-[#082B59] shadow-xs' 
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              Best Sellers
            </button>
            <button 
              onClick={() => setActiveTabSection('new')}
              aria-pressed={activeTabSection === 'new'}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all min-h-[40px] ${
                activeTabSection === 'new' 
                  ? 'bg-white text-[#082B59] shadow-xs' 
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              New Arrivals
            </button>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {activeProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center pt-4">
          <button 
            onClick={() => { setActiveTab('shop'); window.scrollTo(0, 0); }}
            aria-label="View all luxury watches in catalog"
            className="inline-flex items-center gap-2 bg-[#EEF6FF] hover:bg-[#1264D8] text-[#082B59] hover:text-white font-semibold text-xs px-6 py-3.5 rounded-xl transition-all shadow-xs min-h-[44px]"
          >
            <span>View All Luxury Watches ({PRODUCTS.length})</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* 4. SPECIAL PROMO DISCOUNT BANNER */}
      <section aria-label="Exclusive Promotion" className="below-fold-promo max-w-7xl mx-auto px-6">
        <div className="bg-gradient-to-r from-[#082B59] to-[#1264D8] rounded-2xl p-8 lg:p-12 text-white relative overflow-hidden shadow-xl">
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-200">EXCLUSIVE SPRING OFFER</span>
            <h3 className="text-3xl font-extrabold tracking-tight">Receive 10% Off Your First Collector Order</h3>
            <p className="text-sm text-blue-100 leading-relaxed">
              Use promotional code <strong className="bg-white/20 px-2 py-0.5 rounded font-mono text-white">LUXURY10</strong> at checkout to unlock complimentary watch roll & 10% instant savings.
            </p>
            <button 
              onClick={() => { setActiveTab('shop'); window.scrollTo(0, 0); }}
              className="bg-white text-[#082B59] hover:bg-slate-100 px-6 py-3 rounded-xl text-xs font-bold transition-colors shadow-md min-h-[44px]"
            >
              Claim Promo Code & Shop
            </button>
          </div>
        </div>
      </section>

      {/* 5. CRAFTSMANSHIP & HERITAGE SPOTLIGHT */}
      <section aria-label="Craftsmanship and Heritage" className="below-fold-heritage bg-[#EEF6FF] py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1264D8]">SWISS & JAPANESE HOROLOGY</span>
            <h2 className="text-3xl font-extrabold text-[#082B59] tracking-tight">Uncompromising Precision Engineering</h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Every watch in our vault undergoes rigorous 12-point authentication, timing calibration check, and pressure testing by certified watchmakers before dispatch.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-[#1264D8] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-xs font-bold text-slate-900">Certified Master Chronometers</h3>
                  <p className="text-xs text-slate-600">Tested under extreme magnetic field conditions and temperature variances.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-[#1264D8] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-xs font-bold text-slate-900">Precious Metal Hallmarks</h3>
                  <p className="text-xs text-slate-600">Full 18k gold, 904L steel, and Super Titanium casing verification.</p>
                </div>
              </div>
            </div>

            <button 
              onClick={() => { setActiveTab('about'); window.scrollTo(0,0); }}
              aria-label="Read our heritage story"
              className="bg-[#082B59] hover:bg-[#1264D8] text-white px-6 py-3.5 rounded-xl text-xs font-semibold transition-colors inline-block min-h-[44px]"
            >
              Read Our Heritage Story
            </button>
          </div>

          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl bg-white border border-slate-200">
            <img 
              src="/images/watch_patek_nautilus_1794307428852.webp" 
              srcSet={getResponsiveImageSrcSet('/images/watch_patek_nautilus_1794307428852.webp')}
              sizes="(min-width: 1024px) 50vw, 100vw"
              alt="Patek Philippe Craftsmanship Detail" 
              loading="lazy"
              decoding="async"
              width={640}
              height={480}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 6. REVIEWS & TESTIMONIALS */}
      <section aria-label="Collector Testimonials" className="below-fold-reviews max-w-7xl mx-auto px-6 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1264D8]">COLLECTOR REVIEWS</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#082B59]">Trusted by Horologists Worldwide</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: "Lord",
              location: "London, UK",
              watch: "Patek Philippe Calatrava",
              comment: "Chronos delivered my Calatrava in pristine factory sealed condition. The white glove courier service in London was immaculate.",
              stars: 5
            },
            {
              name: "Marcus Vance",
              location: "Geneva, Switzerland",
              watch: "Rolex Submariner Date",
              comment: "Remarkable selection of rare references. Authenticity papers were fully verified at the Geneva boutique.",
              stars: 5
            },
            {
              name: "Alex Chen",
              location: "Singapore",
              watch: "Tissot PRX Powermatic 80",
              comment: "Seamless checkout, 3-day express shipping to Singapore, and top notch customer service.",
              stars: 5
            }
          ].map((item, idx) => (
            <article key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <div className="flex items-center gap-1 text-amber-500">
                {[...Array(item.stars)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <p className="text-xs text-slate-700 italic leading-relaxed">"{item.comment}"</p>
              <div className="pt-2 border-t border-slate-100 text-xs">
                <strong className="text-[#082B59] block font-semibold">{item.name}</strong>
                <span className="text-slate-500">{item.location} · {item.watch}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

    </div>
  );
}
