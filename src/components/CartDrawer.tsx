import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { getResponsiveImageSrcSet } from '../lib/image';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck, Tag } from 'lucide-react';

export default function CartDrawer() {
  const { 
    isCartOpen, 
    setIsCartOpen, 
    cart, 
    removeFromCart, 
    updateQuantity, 
    cartTotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    setActiveTab
  } = useShop();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  // CSS-based enter/exit animation state
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    if (isCartOpen) {
      requestAnimationFrame(() => setIsVisible(true));
    }
  }, [isCartOpen]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => setIsCartOpen(false), 200);
  };

  const discountAmount = appliedCoupon ? (cartTotal * appliedCoupon.discountPercent) / 100 : 0;
  const finalTotal = Math.max(0, cartTotal - discountAmount);
  const freeShippingThreshold = 500;
  const progressPercent = Math.min(100, (cartTotal / freeShippingThreshold) * 100);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    if (!couponInput) return;
    const success = applyCoupon(couponInput);
    if (!success) {
      setCouponError('Invalid promo code. Try LUXURY10 or CHRONOS20');
    } else {
      setCouponInput('');
    }
  };

  const handleProceedToCheckout = () => {
    handleClose();
    setActiveTab('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Cart">
      {/* Backdrop */}
      <div 
        onClick={handleClose}
        className={`fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-200 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
      />

      {/* Slide-over Drawer */}
      <div 
        className={`relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between z-10 overflow-hidden transition-transform duration-300 ease-out ${isVisible ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#1264D8]" aria-hidden="true" />
            <h2 className="text-lg font-bold text-[#082B59]">Your Shopping Bag</h2>
            <span className="text-xs bg-[#EEF6FF] text-[#1264D8] font-bold px-2 py-0.5 rounded-full">
              {cart.length} {cart.length === 1 ? 'item' : 'items'}
            </span>
          </div>
          <button 
            onClick={handleClose}
            aria-label="Close Shopping Cart"
            className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-200 rounded-full transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Free Shipping Bar */}
        <div className="bg-[#EEF6FF] px-5 py-3 border-b border-blue-100 text-xs">
          {cartTotal >= freeShippingThreshold ? (
            <div className="flex items-center gap-2 text-emerald-800 font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
              <span>Congratulations! You qualified for Complimentary Worldwide Express Shipping.</span>
            </div>
          ) : (
            <div>
              <div className="flex justify-between text-slate-800 font-medium mb-1.5">
                <span>Add <strong className="text-[#1264D8]">${freeShippingThreshold - cartTotal}</strong> more for Free Shipping</span>
                <span>{Math.round(progressPercent)}%</span>
              </div>
              <div className="w-full bg-blue-200 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-[#1264D8] h-full transition-all duration-300 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 py-12">
              <ShoppingBag className="w-16 h-16 stroke-1 mb-3 text-slate-300" aria-hidden="true" />
              <p className="text-base font-semibold text-slate-700">Your bag is currently empty</p>
              <p className="text-xs text-slate-500 mt-1 mb-6">Explore our luxury timepiece collection to add items.</p>
              <button 
                onClick={() => {
                  handleClose();
                  setActiveTab('shop');
                }}
                aria-label="Browse watch collections"
                className="bg-[#1264D8] text-white text-xs font-semibold px-5 py-3 rounded-lg hover:bg-[#082B59] transition-colors min-h-[44px]"
              >
                Browse Collections
              </button>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.product.id} className="flex gap-4 p-3 bg-slate-50 border border-slate-200 rounded-xl relative group">
                <img 
                  src={item.product.image} 
                  srcSet={getResponsiveImageSrcSet(item.product.image)}
                  sizes="80px"
                  alt={item.product.name}
                  loading="lazy"
                  decoding="async"
                  width={80}
                  height={80}
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 object-contain bg-white p-1 rounded-lg border border-slate-200 shrink-0"
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] uppercase font-bold text-[#1264D8]">{item.product.brand}</span>
                      <button 
                        onClick={() => removeFromCart(item.product.id)}
                        aria-label={`Remove ${item.product.name} from bag`}
                        className="text-slate-400 hover:text-rose-600 p-1.5 min-h-[36px] min-w-[36px] flex items-center justify-center"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                    <h3 className="text-xs font-semibold text-slate-900 line-clamp-1">{item.product.name}</h3>
                    {item.selectedColor && (
                      <div className="text-[11px] text-slate-500">Color: {item.selectedColor}</div>
                    )}
                  </div>

                  <div className="flex items-center justify-between mt-2 pt-1">
                    <div className="flex items-center border border-slate-300 bg-white rounded-md text-xs">
                      <button 
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        aria-label={`Decrease quantity of ${item.product.name}`}
                        className="p-1.5 hover:bg-slate-100 text-slate-700 min-h-[36px] min-w-[36px] flex items-center justify-center"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <span className="px-2 font-semibold font-mono">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        aria-label={`Increase quantity of ${item.product.name}`}
                        className="p-1.5 hover:bg-slate-100 text-slate-700 min-h-[36px] min-w-[36px] flex items-center justify-center"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <span className="text-sm font-bold text-[#082B59] font-mono tabular-nums">
                      ${(item.product.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary & Checkout */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-slate-200 bg-white space-y-3">
            {/* Coupon Code Section */}
            {appliedCoupon ? (
              <div className="flex items-center justify-between bg-emerald-50 text-emerald-800 text-xs px-3 py-2 rounded-lg border border-emerald-200">
                <div className="flex items-center gap-1.5 font-semibold">
                  <Tag className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  <span>Code <strong>{appliedCoupon.code}</strong> (-{appliedCoupon.discountPercent}%)</span>
                </div>
                <button onClick={removeCoupon} aria-label="Remove coupon" className="text-xs underline hover:text-rose-600">Remove</button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="Promo Code (e.g. LUXURY10)" 
                  aria-label="Enter promotional coupon code"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  className="flex-1 text-xs border border-slate-300 rounded-lg px-3 py-2.5 uppercase focus:outline-none focus:ring-1 focus:ring-[#1264D8]"
                />
                <button type="submit" aria-label="Apply promo code" className="bg-slate-900 text-white text-xs font-medium px-4 py-2.5 rounded-lg hover:bg-slate-800 min-h-[40px]">
                  Apply
                </button>
              </form>
            )}
            {couponError && <p className="text-[11px] text-rose-600" role="alert">{couponError}</p>}

            {/* Totals */}
            <div className="space-y-1.5 text-xs text-slate-700 pt-2 border-t border-slate-100">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">${cartTotal.toLocaleString()}</span>
              </div>
              {appliedCoupon && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Discount ({appliedCoupon.discountPercent}%)</span>
                  <span className="font-mono tabular-nums">-${discountAmount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Insured Express Shipping</span>
                <span className="text-emerald-700 font-semibold">
                  {cartTotal >= freeShippingThreshold ? 'FREE' : '$45'}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#082B59] pt-2 border-t border-slate-200">
                <span>Grand Total</span>
                <span className="font-mono tabular-nums">${finalTotal.toLocaleString()}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button 
              onClick={handleProceedToCheckout}
              aria-label="Proceed to checkout page"
              className="w-full bg-[#1264D8] hover:bg-[#082B59] text-white py-3.5 rounded-xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 mt-2 min-h-[44px]"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
