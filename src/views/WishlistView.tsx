import React from 'react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';
import { Heart, ArrowLeft } from 'lucide-react';

export default function WishlistView() {
  const { wishlist, setActiveTab } = useShop();

  const wishlistedProducts = PRODUCTS.filter(p => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-200 pb-4 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-[#082B59]">Saved Wishlist & Favorites</h1>
          <p className="text-xs text-slate-600 mt-1">You have {wishlistedProducts.length} luxury timepieces saved to your personal collection.</p>
        </div>

        <button 
          onClick={() => { setActiveTab('shop'); window.scrollTo(0, 0); }}
          aria-label="Continue shopping watch collection"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1264D8] hover:underline min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Continue Shopping</span>
        </button>
      </div>

      {wishlistedProducts.length === 0 ? (
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-16 text-center text-slate-600 space-y-4">
          <Heart className="w-16 h-16 stroke-1 text-slate-400 mx-auto" aria-hidden="true" />
          <h2 className="text-lg font-bold text-[#082B59]">Your wishlist is currently empty</h2>
          <p className="text-xs text-slate-600 max-w-sm mx-auto">
            Click the heart icon on any watch card to save models to your personal wishlist for easy comparison.
          </p>
          <button 
            onClick={() => { setActiveTab('shop'); window.scrollTo(0,0); }}
            aria-label="Explore timepieces catalog"
            className="bg-[#1264D8] text-white text-xs font-semibold px-6 py-3 rounded-xl hover:bg-[#082B59] transition-colors min-h-[44px]"
          >
            Explore Timepieces
          </button>
        </div>
      ) : (
        <section aria-label="Wishlist Products Grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      )}
    </div>
  );
}
