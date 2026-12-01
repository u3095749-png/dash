import React, { useState, useMemo, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';
import { getResponsiveImageSrcSet } from '../lib/image';
import { Search, X, ArrowRight } from 'lucide-react';

export default function SearchModal() {
  const { isSearchOpen, setIsSearchOpen, navigateToProduct, navigateToBrand } = useShop();
  const [query, setQuery] = useState('');

  // CSS-based enter/exit animation state
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    if (isSearchOpen) {
      requestAnimationFrame(() => setIsVisible(true));
    }
  }, [isSearchOpen]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => setIsSearchOpen(false), 200);
  };

  const filteredProducts = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.brand.toLowerCase().includes(q) || 
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [query]);

  const handleSelectProduct = (id: string) => {
    handleClose();
    setQuery('');
    navigateToProduct(id);
  };

  const handleSelectBrand = (brand: string) => {
    handleClose();
    setQuery('');
    navigateToBrand(brand);
  };

  if (!isSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4" role="dialog" aria-modal="true" aria-label="Search Watch Catalog">
      {/* Backdrop */}
      <div 
        onClick={handleClose}
        className={`fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-200 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
      />

      {/* Modal Panel */}
      <div 
        className={`relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden z-10 border border-slate-200 transition-all duration-200 ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
      >
        {/* Search Input Field */}
        <div className="flex items-center gap-3 p-4 border-b border-slate-100 bg-slate-50">
          <Search className="w-5 h-5 text-[#1264D8] shrink-0" aria-hidden="true" />
          <input 
            type="text" 
            placeholder="Search by watch model, brand (Rolex, Omega, Patek), or category..."
            aria-label="Search by watch model, brand, or category"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          {query && (
            <button 
              onClick={() => setQuery('')} 
              aria-label="Clear search text"
              className="p-1.5 text-slate-400 hover:text-slate-600 min-h-[36px] min-w-[36px] flex items-center justify-center"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
          <button 
            onClick={handleClose} 
            aria-label="Close search overlay"
            className="text-xs text-slate-600 font-semibold px-2.5 py-1.5 rounded hover:bg-slate-200 min-h-[36px]"
          >
            Esc
          </button>
        </div>

        {/* Results or Quick Suggestions */}
        <div className="p-5 max-h-[70vh] overflow-y-auto">
          {query.trim() === '' ? (
            <div>
              <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Popular Brand Searches</h2>
              <div className="flex flex-wrap gap-2 mb-6">
                {['Rolex', 'Patek Philippe', 'Omega', 'TAG Heuer', 'Tissot', 'Seiko'].map(brand => (
                  <button 
                    key={brand}
                    onClick={() => handleSelectBrand(brand)}
                    aria-label={`Search brand ${brand}`}
                    className="text-xs font-semibold px-3.5 py-2 bg-[#EEF6FF] text-[#082B59] hover:bg-[#1264D8] hover:text-white rounded-lg transition-colors min-h-[36px]"
                  >
                    {brand}
                  </button>
                ))}
              </div>

              <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Featured Timepieces</h2>
              <div className="space-y-2">
                {PRODUCTS.slice(0, 3).map(product => (
                  <button 
                    type="button"
                    key={product.id}
                    onClick={() => handleSelectProduct(product.id)}
                    className="w-full text-left flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-200"
                  >
                    <span className="flex items-center gap-3">
                      <img 
                        src={product.image} 
                        srcSet={getResponsiveImageSrcSet(product.image)}
                        sizes="40px"
                        alt={product.name}
                        loading="lazy"
                        decoding="async"
                        width={40}
                        height={40}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 object-contain bg-white rounded-md border border-slate-200 p-0.5"
                      />
                      <span>
                        <span className="text-[10px] uppercase font-bold text-[#1264D8]">{product.brand}</span>
                        <span className="block text-xs font-semibold text-slate-900">{product.name}</span>
                      </span>
                    </span>
                    <span className="text-xs font-mono font-bold text-[#082B59]">${product.price.toLocaleString()}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-8 text-slate-500">
              <p className="text-sm">No watch models found matching "<strong>{query}</strong>"</p>
              <p className="text-xs text-slate-400 mt-1">Try searching for 'Rolex', 'Chronograph', 'Automatic', or 'Patek'.</p>
            </div>
          ) : (
            <div>
              <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Search Results ({filteredProducts.length})</h2>
              <div className="space-y-2">
                {filteredProducts.map(product => (
                  <button 
                    type="button"
                    key={product.id}
                    onClick={() => handleSelectProduct(product.id)}
                    className="w-full text-left flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-[#EEF6FF] transition-colors border border-slate-200"
                  >
                    <span className="flex items-center gap-3">
                      <img 
                        src={product.image} 
                        srcSet={getResponsiveImageSrcSet(product.image)}
                        sizes="48px"
                        alt={product.name}
                        loading="lazy"
                        decoding="async"
                        width={48}
                        height={48}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 object-contain bg-white rounded-lg border border-slate-200 p-1 shrink-0"
                      />
                      <span>
                        <span className="flex items-center gap-2 text-[10px] text-slate-500 font-semibold">
                          <span className="text-[#1264D8]">{product.brand}</span>
                          <span>·</span>
                          <span>{product.category}</span>
                        </span>
                        <span className="block text-xs font-bold text-slate-900">{product.name}</span>
                        <span className="block text-[11px] text-slate-500 line-clamp-1">{product.description}</span>
                      </span>
                    </span>
                    <span className="text-right shrink-0">
                      <span className="block text-xs font-mono font-bold text-[#082B59]">${product.price.toLocaleString()}</span>
                      <span className="text-[10px] text-[#1264D8] font-semibold flex items-center gap-1 justify-end mt-1">
                        <span>View</span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
