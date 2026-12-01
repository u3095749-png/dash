import React, { useState, memo, useCallback } from 'react';
import { Product } from '../data/products';
import { useShop } from '../context/ShopContext';
import { getResponsiveImageSrcSet } from '../lib/image';
import { Heart, ShoppingBag, Star, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

// Memoize the currency formatter outside component to avoid re-creation
const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0
});

export default memo(function ProductCard({ product }: ProductCardProps) {
  const { navigateToProduct, toggleWishlist, isInWishlist, addToCart } = useShop();
  const isWishlisted = isInWishlist(product.id);
  const [imageFailed, setImageFailed] = useState(false);

  const formattedPrice = currencyFormatter.format(product.price);
  const formattedOriginalPrice = currencyFormatter.format(product.originalPrice);

  const handleImageError = useCallback(() => setImageFailed(true), []);
  const handleNavigate = useCallback(() => navigateToProduct(product.id), [navigateToProduct, product.id]);
  const handleToggleWishlist = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  }, [toggleWishlist, product.id]);
  const handleAddToCart = useCallback(() => addToCart(product), [addToCart, product]);

  return (
    <article 
      className="group bg-white rounded-xl border border-slate-200 shadow-xs hover:shadow-xl hover:-translate-y-1 motion-reduce:transform-none transition-all duration-300 flex flex-col justify-between overflow-hidden relative"
    >
      {/* Top badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1 items-start">
        {product.discountPercentage > 0 && (
          <span className="bg-[#3498db] text-white text-[11px] font-bold px-2 py-0.5 rounded shadow-xs">
            -{product.discountPercentage}%
          </span>
        )}
        {product.isLimitedEdition && (
          <span className="bg-[#082B59] text-white text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded shadow-xs">
            Limited Edition
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      <button 
        onClick={handleToggleWishlist}
        aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
        className={`absolute top-3 right-3 z-10 p-2.5 rounded-full backdrop-blur-md transition-colors shadow-xs min-h-[40px] min-w-[40px] flex items-center justify-center ${
          isWishlisted 
            ? 'bg-rose-50 text-rose-600 border border-rose-200' 
            : 'bg-white/90 text-slate-500 hover:text-rose-500 hover:bg-white'
        }`}
      >
        <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current text-rose-600' : ''}`} aria-hidden="true" />
      </button>

      {/* Image Container with Fallback */}
      <button 
        type="button"
        onClick={handleNavigate}
        aria-label={`View details for ${product.name}`}
        className="cursor-pointer relative aspect-[4/3] bg-slate-50 overflow-hidden flex items-center justify-center p-4 w-full"
      >
        {imageFailed ? (
          <span className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-500 p-4 text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#082B59]">{product.brand}</span>
            <span className="text-sm font-medium text-slate-700 mt-1">{product.name}</span>
          </span>
        ) : (
          <img 
            src={product.image} 
            srcSet={getResponsiveImageSrcSet(product.image)}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 80vw"
            alt=""
            loading="lazy"
            decoding="async"
            width={320}
            height={240}
            onError={handleImageError}
            className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-500"
          />
        )}

        {/* Overlay Quick View Button */}
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <span className="bg-white text-[#082B59] px-4 py-2 rounded-lg text-xs font-semibold shadow-md flex items-center gap-1.5">
            <Eye className="w-4 h-4" aria-hidden="true" />
            <span>View Details</span>
          </span>
        </div>
      </button>

      {/* Card Content & Zero-Pill Metadata */}
      <div className="p-5 flex flex-col flex-grow justify-between gap-3">
        <div>
          {/* Zero-Pill Clean Metadata */}
          <div className="flex items-center gap-2 text-xs text-slate-600 font-medium mb-1">
            <span className="text-[#1264D8] font-semibold">{product.brand}</span>
            <span aria-hidden="true">·</span>
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span>{product.specs.movement}</span>
          </div>

          <h3 className="text-base font-semibold text-slate-900 group-hover:text-[#1264D8] transition-colors line-clamp-1">
            <button type="button" onClick={handleNavigate} className="text-left">
              {product.name}
            </button>
          </h3>

          <p className="text-xs text-slate-600 line-clamp-2 mt-1">
            {product.description}
          </p>
        </div>

        <div>
          {/* Ratings */}
          <div className="flex items-center gap-1 text-xs text-amber-500 mb-2">
            <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
            <span className="font-semibold text-slate-800">{product.rating}</span>
            <span className="text-slate-500 font-normal">({product.reviewCount} reviews)</span>
          </div>

          {/* Pricing & Add to Cart */}
          <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
            <div>
              <div className="text-base font-bold text-[#082B59] font-mono tabular-nums">
                {formattedPrice}
              </div>
              {product.originalPrice > product.price && (
                <div className="text-xs text-slate-500 line-through font-mono tabular-nums">
                  {formattedOriginalPrice}
                </div>
              )}
            </div>

            <button 
              onClick={handleAddToCart}
              aria-label={`Add ${product.name} to shopping bag`}
              className="bg-[#1264D8] hover:bg-[#082B59] text-white p-2.5 px-3 rounded-lg text-xs font-semibold shadow-xs transition-colors flex items-center gap-1.5 min-h-[40px]"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Add</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
});
