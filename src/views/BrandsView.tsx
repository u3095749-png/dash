import React from 'react';
import { useShop } from '../context/ShopContext';
import { BRANDS, PRODUCTS } from '../data/products';
import { ArrowRight, MapPin } from 'lucide-react';

export default function BrandsView() {
  const { navigateToBrand } = useShop();

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#1264D8]">OFFICIAL BRAND DIRECTORY</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#082B59] tracking-tight">World Class Luxury Manufactures</h1>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          Explore iconic Swiss, Japanese, and American horological houses. Each brand represented in our collection brings centuries of horological heritage and engineering excellence.
        </p>
      </div>

      <section aria-label="Brand Directory Cards" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {BRANDS.map(brand => {
          const brandProducts = PRODUCTS.filter(p => p.brand.toLowerCase() === brand.name.toLowerCase());

          return (
            <article 
              key={brand.id}
              onClick={() => navigateToBrand(brand.name)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  navigateToBrand(brand.name);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Explore ${brand.name} watch collection with ${brandProducts.length} models`}
              className="group bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-200 p-6 cursor-pointer flex flex-col justify-between space-y-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1264D8]"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h2 className="text-xl font-extrabold tracking-tight text-[#082B59] group-hover:text-[#1264D8] transition-colors font-sans">
                    {brand.name}
                  </h2>
                  <span className="text-xs font-bold text-[#1264D8] bg-[#EEF6FF] px-2.5 py-1 rounded-full">
                    Est. {brand.established}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-600 font-medium">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#1264D8]" aria-hidden="true" />
                    {brand.origin}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{brandProducts.length} Models</span>
                </div>

                <p className="text-xs italic text-[#082B59] font-semibold">"{brand.tagline}"</p>
                <p className="text-xs text-slate-700 line-clamp-3 leading-relaxed">{brand.description}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#1264D8]">
                <span>Explore {brand.name} Collection</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
