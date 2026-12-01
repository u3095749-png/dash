import React, { useMemo } from 'react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS, BRANDS } from '../data/products';
import ProductCard from '../components/ProductCard';
import { SlidersHorizontal, Search, RotateCcw } from 'lucide-react';

export default function ShopView() {
  const { 
    searchQuery, 
    setSearchQuery,
    categoryFilter, 
    setCategoryFilter,
    brandFilter, 
    setBrandFilter,
    priceRange, 
    setPriceRange,
    sortBy, 
    setSortBy 
  } = useShop();

  const categories = ['All', 'Chronograph', 'Automatic', 'Dress', 'Diver', 'Digital'];
  const brandList = ['All', ...BRANDS.map(b => b.name)];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches = 
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q);
        if (!matches) return false;
      }
      // Category
      if (categoryFilter !== 'All' && p.category !== categoryFilter) return false;
      // Brand
      if (brandFilter !== 'All' && p.brand.toLowerCase() !== brandFilter.toLowerCase()) return false;
      // Price
      if (p.price < priceRange[0] || p.price > priceRange[1]) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'popularity') return b.reviewCount - a.reviewCount;
      if (sortBy === 'newest') return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
      return 0; // featured default
    });
  }, [searchQuery, categoryFilter, brandFilter, priceRange, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setCategoryFilter('All');
    setBrandFilter('All');
    setPriceRange([0, 60000]);
    setSortBy('featured');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-[#082B59] tracking-tight">Shop All Luxury Timepieces</h1>
          <p className="text-xs text-slate-600 mt-1">Showing {filteredProducts.length} certified luxury watches available for immediate dispatch.</p>
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-3">
          <label htmlFor="sort-by-select" className="text-xs font-semibold text-slate-700 shrink-0">Sort By:</label>
          <select 
            id="sort-by-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-white border border-slate-300 rounded-lg text-xs font-medium text-slate-800 px-3 py-2.5 min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#1264D8]"
          >
            <option value="featured">Featured Collection</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="popularity">Popularity & Reviews</option>
            <option value="newest">Newest Releases</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar Filter Panel */}
        <aside aria-label="Filters" className="lg:col-span-1 bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-6 h-fit">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div className="flex items-center gap-2 font-bold text-sm text-[#082B59]">
              <SlidersHorizontal className="w-4 h-4 text-[#1264D8]" aria-hidden="true" />
              <span>Filters</span>
            </div>
            <button 
              onClick={resetFilters}
              aria-label="Reset all search and category filters"
              className="text-xs font-medium text-slate-600 hover:text-[#1264D8] flex items-center gap-1 min-h-[36px] px-2 rounded"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>

          {/* Search filter input */}
          <div>
            <label htmlFor="shop-search-input" className="text-xs font-bold text-slate-700 block mb-1.5">Search Keywords</label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" aria-hidden="true" />
              <input 
                id="shop-search-input"
                type="text" 
                placeholder="Search model, brand..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-slate-300 text-xs rounded-lg pl-9 pr-3 py-2.5 min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#1264D8]"
              />
            </div>
          </div>

          {/* Brand Filter */}
          <div>
            <span className="text-xs font-bold text-slate-700 block mb-1.5">Watch Brand</span>
            <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
              {brandList.map(brand => (
                <button 
                  key={brand}
                  onClick={() => setBrandFilter(brand)}
                  aria-label={`Filter by brand ${brand}`}
                  className={`w-full text-left text-xs px-3 py-2 rounded-lg transition-colors flex items-center justify-between min-h-[38px] ${
                    brandFilter.toLowerCase() === brand.toLowerCase()
                      ? 'bg-[#1264D8] text-white font-semibold'
                      : 'text-slate-700 hover:bg-slate-200/80'
                  }`}
                >
                  <span>{brand}</span>
                  {brand !== 'All' && (
                    <span className="text-[10px] opacity-80">
                      ({PRODUCTS.filter(p => p.brand.toLowerCase() === brand.toLowerCase()).length})
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <span className="text-xs font-bold text-slate-700 block mb-1.5">Category</span>
            <div className="space-y-1">
              {categories.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  aria-label={`Filter by category ${cat}`}
                  className={`w-full text-left text-xs px-3 py-2 rounded-lg transition-colors min-h-[38px] ${
                    categoryFilter === cat
                      ? 'bg-[#082B59] text-white font-semibold'
                      : 'text-slate-700 hover:bg-slate-200/80'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div>
            <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5">
              <label htmlFor="price-range-slider">Max Price</label>
              <span className="font-mono text-[#1264D8] font-bold">${priceRange[1].toLocaleString()}</span>
            </div>
            <input 
              id="price-range-slider"
              type="range" 
              min={200}
              max={60000}
              step={500}
              aria-label="Filter watches by maximum price"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
              className="w-full accent-[#1264D8] cursor-pointer min-h-[36px]"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
              <span>$200</span>
              <span>$60,000+</span>
            </div>
          </div>
        </aside>

        {/* Product Grid Area */}
        <section aria-label="Watch Collection Results" className="lg:col-span-3">
          {filteredProducts.length === 0 ? (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-12 text-center text-slate-600">
              <p className="text-base font-bold text-[#082B59]">No timepieces match your current filters</p>
              <p className="text-xs mt-1 mb-4">Try widening your price range or clearing brand selections.</p>
              <button 
                onClick={resetFilters}
                aria-label="Clear all applied filters"
                className="bg-[#1264D8] text-white text-xs font-semibold px-5 py-2.5 rounded-lg hover:bg-[#082B59] min-h-[44px]"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
