import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS, Review } from '../data/products';
import ProductCard from '../components/ProductCard';
import { getResponsiveImageSrcSet } from '../lib/image';
import { 
  Heart, ShoppingBag, Star, ShieldCheck, Truck, RotateCcw, 
  ArrowLeft, ZoomIn, X 
} from 'lucide-react';

export default function ProductDetailView() {
  const { 
    selectedProductId, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    setActiveTab,
    navigateToBrand
  } = useShop();

  const product = PRODUCTS.find(p => p.id === selectedProductId) || PRODUCTS[0];
  const isWishlisted = isInWishlist(product.id);

  const [selectedImage, setSelectedImage] = useState(product.image);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '');
  const [quantity, setQuantity] = useState(1);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [activeTabSection, setActiveTabSection] = useState<'specs' | 'reviews' | 'craftsmanship'>('specs');

  // New review form
  const [reviewName, setReviewName] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewsList, setReviewsList] = useState<Review[]>(product.reviews);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(product.price);

  const formattedOriginalPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(product.originalPrice);

  const relatedProducts = PRODUCTS.filter(p => p.id !== product.id && (p.brand === product.brand || p.category === product.category)).slice(0, 4);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewName && reviewComment) {
      const newRev: Review = {
        id: `rev-${Date.now()}`,
        userName: reviewName,
        rating: reviewRating,
        date: new Date().toISOString().split('T')[0],
        comment: reviewComment,
        verified: true
      };
      setReviewsList([newRev, ...reviewsList]);
      setReviewName('');
      setReviewComment('');
      setReviewSubmitted(true);
      setTimeout(() => setReviewSubmitted(false), 4000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-12">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-600">
        <button onClick={() => setActiveTab('home')} className="hover:text-[#1264D8] min-h-[36px] flex items-center">Home</button>
        <span aria-hidden="true">/</span>
        <button onClick={() => setActiveTab('shop')} className="hover:text-[#1264D8] min-h-[36px] flex items-center">Shop</button>
        <span aria-hidden="true">/</span>
        <button onClick={() => navigateToBrand(product.brand)} className="hover:text-[#1264D8] font-semibold text-[#1264D8] min-h-[36px] flex items-center">{product.brand}</button>
        <span aria-hidden="true">/</span>
        <span className="text-slate-800 truncate max-w-xs font-medium" aria-current="page">{product.name}</span>
      </nav>

      {/* PDP Main Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Gallery (7 cols) */}
        <section aria-label="Product Media Gallery" className="lg:col-span-7 space-y-4">
          <div className="relative aspect-[4/3] bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden group flex items-center justify-center p-6">
            <img 
              src={selectedImage} 
              srcSet={getResponsiveImageSrcSet(selectedImage)}
              sizes="(min-width: 1024px) 58vw, 100vw"
              alt={`High resolution photo of ${product.brand} ${product.name}`}
              loading="eager"
              decoding="async"
              width={700}
              height={525}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain cursor-zoom-in group-hover:scale-105 transition-transform duration-500"
              onClick={() => setIsZoomOpen(true)}
            />
            
            <button 
              onClick={() => setIsZoomOpen(true)}
              aria-label="Open enlarged product photograph"
              className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md p-2.5 px-3.5 rounded-xl shadow-md text-slate-800 hover:text-[#1264D8] flex items-center gap-1.5 text-xs font-semibold min-h-[44px]"
            >
              <ZoomIn className="w-4 h-4" aria-hidden="true" />
              <span>Click to Zoom</span>
            </button>
          </div>

          {/* Thumbnail Strip */}
          <div className="flex gap-3 overflow-x-auto pb-2" role="region" aria-label="Product Alternate Views">
            {[product.image, ...product.additionalImages].map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setSelectedImage(img)}
                aria-label={`View photo angle ${idx + 1}`}
                className={`w-20 h-20 bg-slate-50 border rounded-xl overflow-hidden p-1 shrink-0 transition-all min-h-[44px] min-w-[44px] ${
                  selectedImage === img ? 'border-2 border-[#1264D8] shadow-xs' : 'border-slate-200 opacity-80 hover:opacity-100'
                }`}
              >
                <img 
                  src={img} 
                  srcSet={getResponsiveImageSrcSet(img)}
                  sizes="80px"
                  alt={`Thumbnail view ${idx + 1}`} 
                  loading="lazy"
                  decoding="async"
                  width={80}
                  height={80}
                  referrerPolicy="no-referrer" 
                  className="w-full h-full object-contain" 
                />
              </button>
            ))}
          </div>
        </section>

        {/* Right Purchase Module (5 cols) */}
        <section aria-label="Purchase Options" className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6">
          
          <div>
            <div className="flex items-center justify-between">
              <button 
                onClick={() => navigateToBrand(product.brand)}
                aria-label={`Browse more watches by ${product.brand}`}
                className="text-xs font-bold uppercase tracking-wider text-[#1264D8] hover:underline min-h-[36px] flex items-center"
              >
                {product.brand} · {product.collection}
              </button>
              
              <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                product.stock > 0 ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800'
              }`}>
                {product.stock > 0 ? `In Stock (${product.stock} units)` : 'Out of Stock'}
              </span>
            </div>

            <h1 className="text-2xl font-extrabold text-[#082B59] tracking-tight mt-1">{product.name}</h1>
            
            {/* Rating Stars */}
            <div className="flex items-center gap-2 mt-2">
              <div className="flex text-amber-500" aria-label={`Rated ${product.rating} out of 5 stars`}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'stroke-current fill-none'}`} aria-hidden="true" />
                ))}
              </div>
              <span className="text-xs font-bold text-slate-800">{product.rating}</span>
              <span className="text-xs text-slate-500">({reviewsList.length} reviews)</span>
            </div>
          </div>

          {/* Pricing */}
          <div className="bg-[#EEF6FF] p-4 rounded-xl flex items-center justify-between border border-blue-100">
            <div>
              <div className="text-2xl font-extrabold text-[#082B59] font-mono tabular-nums">
                {formattedPrice}
              </div>
              {product.originalPrice > product.price && (
                <div className="text-xs text-slate-500 line-through font-mono tabular-nums">
                  Original: {formattedOriginalPrice}
                </div>
              )}
            </div>

            {product.discountPercentage > 0 && (
              <span className="bg-[#1264D8] text-white text-xs font-extrabold px-3 py-1.5 rounded-lg shadow-xs">
                Save {product.discountPercentage}%
              </span>
            )}
          </div>

          <p className="text-xs text-slate-700 leading-relaxed">
            {product.description}
          </p>

          {/* Color Selection Swatches */}
          {product.colors && product.colors.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-800 block">
                Dial & Finish Option: <span className="text-[#1264D8] font-semibold">{selectedColor}</span>
              </span>
              <div className="flex items-center gap-3">
                {product.colors.map(color => (
                  <button 
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    aria-label={`Select ${color.name} finish`}
                    className={`flex items-center gap-2 px-3 py-2 border rounded-lg text-xs font-medium transition-all min-h-[40px] ${
                      selectedColor === color.name 
                        ? 'border-[#1264D8] bg-[#EEF6FF] text-[#082B59] font-semibold ring-1 ring-[#1264D8]' 
                        : 'border-slate-300 text-slate-700 hover:border-slate-400'
                    }`}
                  >
                    <span className="w-3.5 h-3.5 rounded-full border border-slate-300 shadow-2xs" style={{ backgroundColor: color.hex }} aria-hidden="true" />
                    <span>{color.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity Selector & Add To Cart Actions */}
          <div className="space-y-3 pt-2">
            <div className="flex gap-3">
              <div className="flex items-center border border-slate-300 rounded-xl bg-slate-50 text-sm font-semibold">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  aria-label="Decrease quantity"
                  className="px-3.5 py-3 hover:bg-slate-200 text-slate-800 rounded-l-xl min-h-[44px] min-w-[44px] flex items-center justify-center"
                >
                  -
                </button>
                <span className="px-3 font-mono font-bold" aria-live="polite">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  aria-label="Increase quantity"
                  className="px-3.5 py-3 hover:bg-slate-200 text-slate-800 rounded-r-xl min-h-[44px] min-w-[44px] flex items-center justify-center"
                >
                  +
                </button>
              </div>

              <button 
                onClick={() => addToCart(product, quantity, selectedColor)}
                aria-label={`Add ${quantity} ${product.name} to shopping bag`}
                className="flex-1 bg-[#1264D8] hover:bg-[#082B59] text-white py-3 px-6 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-colors flex items-center justify-center gap-2 min-h-[44px]"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>Add to Shopping Bag</span>
              </button>

              <button 
                onClick={() => toggleWishlist(product.id)}
                aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                className={`p-3 rounded-xl border transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center ${
                  isWishlisted 
                    ? 'bg-rose-50 text-rose-600 border-rose-200' 
                    : 'bg-slate-50 text-slate-500 hover:text-rose-600 border-slate-300'
                }`}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Guarantee Badges */}
          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-100 text-[11px] text-slate-700">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#1264D8] shrink-0" aria-hidden="true" />
              <span>Authentic Guaranteed</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-[#1264D8] shrink-0" aria-hidden="true" />
              <span>Free Express Delivery</span>
            </div>
            <div className="flex items-center gap-1.5">
              <RotateCcw className="w-4 h-4 text-[#1264D8] shrink-0" aria-hidden="true" />
              <span>30-Day Returns</span>
            </div>
          </div>

        </section>
      </div>

      {/* PDP Detailed Tabs */}
      <section aria-label="Product Specifications and Reviews" className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6">
        
        {/* Tab selector */}
        <div role="tablist" aria-label="Product Information Tabs" className="flex border-b border-slate-200 gap-6 text-sm font-semibold">
          <button 
            role="tab"
            aria-selected={activeTabSection === 'specs'}
            onClick={() => setActiveTabSection('specs')}
            className={`pb-3 border-b-2 transition-colors min-h-[40px] ${
              activeTabSection === 'specs' 
                ? 'border-[#1264D8] text-[#1264D8]' 
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Technical Specifications
          </button>
          <button 
            role="tab"
            aria-selected={activeTabSection === 'craftsmanship'}
            onClick={() => setActiveTabSection('craftsmanship')}
            className={`pb-3 border-b-2 transition-colors min-h-[40px] ${
              activeTabSection === 'craftsmanship' 
                ? 'border-[#1264D8] text-[#1264D8]' 
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Craftsmanship & Movement
          </button>
          <button 
            role="tab"
            aria-selected={activeTabSection === 'reviews'}
            onClick={() => setActiveTabSection('reviews')}
            className={`pb-3 border-b-2 transition-colors min-h-[40px] ${
              activeTabSection === 'reviews' 
                ? 'border-[#1264D8] text-[#1264D8]' 
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Customer Reviews ({reviewsList.length})
          </button>
        </div>

        {/* Tab Content 1: Specs */}
        {activeTabSection === 'specs' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs" role="tabpanel">
            <div className="flex justify-between p-3.5 bg-slate-50 rounded-lg border border-slate-100">
              <span className="text-slate-600">Case Material</span>
              <strong className="text-slate-900">{product.specs.caseMaterial}</strong>
            </div>
            <div className="flex justify-between p-3.5 bg-slate-50 rounded-lg border border-slate-100">
              <span className="text-slate-600">Strap / Bracelet</span>
              <strong className="text-slate-900">{product.specs.strapMaterial}</strong>
            </div>
            <div className="flex justify-between p-3.5 bg-slate-50 rounded-lg border border-slate-100">
              <span className="text-slate-600">Calibre Movement</span>
              <strong className="text-slate-900">{product.specs.movement}</strong>
            </div>
            <div className="flex justify-between p-3.5 bg-slate-50 rounded-lg border border-slate-100">
              <span className="text-slate-600">Water Resistance Rating</span>
              <strong className="text-slate-900">{product.specs.waterResistance}</strong>
            </div>
            <div className="flex justify-between p-3.5 bg-slate-50 rounded-lg border border-slate-100">
              <span className="text-slate-600">Case Diameter</span>
              <strong className="text-slate-900">{product.specs.caseDiameter}</strong>
            </div>
            <div className="flex justify-between p-3.5 bg-slate-50 rounded-lg border border-slate-100">
              <span className="text-slate-600">Glass / Crystal Type</span>
              <strong className="text-slate-900">{product.specs.glassType}</strong>
            </div>
            <div className="flex justify-between p-3.5 bg-slate-50 rounded-lg border border-slate-100">
              <span className="text-slate-600">Power Reserve</span>
              <strong className="text-slate-900">{product.specs.powerReserve}</strong>
            </div>
            <div className="flex justify-between p-3.5 bg-slate-50 rounded-lg border border-slate-100">
              <span className="text-slate-600">Manufacturer Warranty</span>
              <strong className="text-slate-900">{product.specs.warrantyYears} Years International</strong>
            </div>
          </div>
        )}

        {/* Tab Content 2: Craftsmanship */}
        {activeTabSection === 'craftsmanship' && (
          <div className="space-y-4 text-xs text-slate-700 leading-relaxed max-w-3xl" role="tabpanel">
            <p>{product.craftsmanship}</p>
            <div className="p-4 bg-[#EEF6FF] rounded-xl border border-blue-100 space-y-2">
              <h3 className="font-bold text-[#082B59] text-sm">Chronos 12-Point Horology Inspection</h3>
              <p className="text-slate-600">
                Prior to dispatch from our Geneva central vault, this timepiece is calibrated on digital Witschi timing equipment, pressure-tested for water tightness, and verified by serial number with official brand records.
              </p>
            </div>
          </div>
        )}

        {/* Tab Content 3: Customer Reviews */}
        {activeTabSection === 'reviews' && (
          <div className="space-y-8" role="tabpanel">
            <div className="space-y-4">
              {reviewsList.map(rev => (
                <div key={rev.id} className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <strong className="text-slate-900 font-bold">{rev.userName}</strong>
                      {rev.verified && (
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-semibold">Verified Buyer</span>
                      )}
                    </div>
                    <span className="text-slate-500 text-[11px]">{rev.date}</span>
                  </div>

                  <div className="flex text-amber-500" aria-label={`${rev.rating} out of 5 stars`}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-current' : 'stroke-current'}`} aria-hidden="true" />
                    ))}
                  </div>

                  <p className="text-slate-700 italic">"{rev.comment}"</p>
                </div>
              ))}
            </div>

            {/* Submit a Review Form */}
            <div className="bg-[#EEF6FF] p-5 rounded-2xl border border-blue-100 space-y-4 max-w-xl">
              <h3 className="text-sm font-bold text-[#082B59]">Write a Verified Collector Review</h3>
              {reviewSubmitted ? (
                <div className="text-xs bg-emerald-100 text-emerald-800 p-3 rounded-lg font-semibold" role="alert">
                  Thank you! Your review has been published.
                </div>
              ) : (
                <form onSubmit={handleAddReview} className="space-y-3">
                  <div>
                    <label htmlFor="review-author-name" className="text-xs font-bold text-slate-700 block mb-1">Your Name</label>
                    <input 
                      id="review-author-name"
                      type="text" 
                      required
                      placeholder="e.g. Lord Sterling"
                      value={reviewName}
                      onChange={(e) => setReviewName(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-lg text-xs px-3 py-2.5 min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#1264D8]"
                    />
                  </div>

                  <div>
                    <label htmlFor="review-rating-select" className="text-xs font-bold text-slate-700 block mb-1">Rating</label>
                    <select 
                      id="review-rating-select"
                      value={reviewRating}
                      onChange={(e) => setReviewRating(Number(e.target.value))}
                      className="bg-white border border-slate-300 rounded-lg text-xs px-3 py-2.5 min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#1264D8]"
                    >
                      <option value={5}>5 Stars - Outstanding</option>
                      <option value={4}>4 Stars - Excellent</option>
                      <option value={3}>3 Stars - Good</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="review-comment-textarea" className="text-xs font-bold text-slate-700 block mb-1">Review Comments</label>
                    <textarea 
                      id="review-comment-textarea"
                      required
                      rows={3}
                      placeholder="Share your experience with wrist presence, finishing, and delivery..."
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-lg text-xs p-3 focus:outline-none focus:ring-2 focus:ring-[#1264D8]"
                    />
                  </div>

                  <button 
                    type="submit" 
                    aria-label="Submit your verified review"
                    className="bg-[#1264D8] hover:bg-[#082B59] text-white text-xs font-bold px-5 py-2.5 rounded-lg transition-colors min-h-[44px]"
                  >
                    Post Review
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Related Products Carousel */}
      {relatedProducts.length > 0 && (
        <section aria-label="Related Timepieces" className="space-y-4 pt-6">
          <h2 className="text-xl font-extrabold text-[#082B59]">More from {product.brand} & Similar Collection</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map(rel => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}

      {/* Image Zoom Modal Overlay */}
        {isZoomOpen && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged Watch Photograph"
          >
            <button 
              onClick={() => setIsZoomOpen(false)}
              aria-label="Close enlarged view"
              className="absolute top-6 right-6 text-white p-2.5 hover:bg-white/20 rounded-full min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <X className="w-8 h-8" aria-hidden="true" />
            </button>
            <img 
              src={selectedImage} 
              alt={`Zoomed image of ${product.name}`}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
            />
          </div>
        )}
    </div>
  );
}
