import React, { useState } from 'react';
import { useShop, OrderReceipt } from '../context/ShopContext';
import { getResponsiveImageSrcSet } from '../lib/image';
import { ShieldCheck, Truck, CreditCard, Lock } from 'lucide-react';

export default function CheckoutView() {
  const { cart, cartTotal, appliedCoupon, addOrder, setActiveTab } = useShop();

  const [fullName, setFullName] = useState('Lord Sterling');
  const [email, setEmail] = useState('sterling@genevacollection.ch');
  const [address, setAddress] = useState('42 Rue du Rhône');
  const [city, setCity] = useState('Geneva');
  const [postalCode, setPostalCode] = useState('1204');
  const [country, setCountry] = useState('Switzerland');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod' | 'wire'>('card');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const discountAmount = appliedCoupon ? (cartTotal * appliedCoupon.discountPercent) / 100 : 0;
  const shippingFee = cartTotal >= 500 ? 0 : 45;
  const grandTotal = Math.max(0, cartTotal - discountAmount + shippingFee);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const newOrder: OrderReceipt = {
        orderId: `CHN-${Math.floor(100000 + Math.random() * 900000)}`,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        items: [...cart],
        subtotal: cartTotal,
        discount: discountAmount,
        shipping: shippingFee,
        total: grandTotal,
        shippingInfo: {
          fullName,
          email,
          address,
          city,
          postalCode,
          country,
          paymentMethod: paymentMethod === 'card' ? 'Credit Card (Visa/Mastercard/Amex)' : paymentMethod === 'cod' ? 'Cash on Delivery (Verified)' : 'Swiss Bank Wire Transfer'
        }
      };

      addOrder(newOrder);
      setIsSubmitting(false);
    }, 1200);
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[#082B59]">Your shopping bag is empty</h1>
        <p className="text-xs text-slate-600">Add timepieces to your bag before proceeding to checkout.</p>
        <button 
          onClick={() => setActiveTab('shop')}
          aria-label="Browse watches catalog"
          className="bg-[#1264D8] text-white text-xs font-bold px-6 py-3 rounded-xl min-h-[44px]"
        >
          Browse Watches
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-3xl font-extrabold text-[#082B59]">Secure Insured Checkout</h1>
        <p className="text-xs text-slate-600 mt-1">256-Bit SSL Encrypted International Horology Dispatch.</p>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Form (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Section 1: Customer & Shipping Address */}
          <fieldset className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
            <legend className="text-base font-bold text-[#082B59] flex items-center gap-2 px-1">
              <Truck className="w-5 h-5 text-[#1264D8]" aria-hidden="true" />
              <span>1. Shipping Information</span>
            </legend>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label htmlFor="checkout-full-name" className="font-semibold text-slate-700 block mb-1">Full Legal Name *</label>
                <input 
                  id="checkout-full-name"
                  type="text" 
                  required
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg p-2.5 min-h-[44px] bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1264D8]"
                />
              </div>

              <div>
                <label htmlFor="checkout-email" className="font-semibold text-slate-700 block mb-1">Email Address (Receipt & Tracking) *</label>
                <input 
                  id="checkout-email"
                  type="email" 
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg p-2.5 min-h-[44px] bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1264D8]"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="checkout-street-address" className="font-semibold text-slate-700 block mb-1">Street Address *</label>
                <input 
                  id="checkout-street-address"
                  type="text" 
                  required
                  autoComplete="street-address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg p-2.5 min-h-[44px] bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1264D8]"
                />
              </div>

              <div>
                <label htmlFor="checkout-city" className="font-semibold text-slate-700 block mb-1">City *</label>
                <input 
                  id="checkout-city"
                  type="text" 
                  required
                  autoComplete="address-level2"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg p-2.5 min-h-[44px] bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1264D8]"
                />
              </div>

              <div>
                <label htmlFor="checkout-postal-code" className="font-semibold text-slate-700 block mb-1">Postal / Zip Code *</label>
                <input 
                  id="checkout-postal-code"
                  type="text" 
                  required
                  autoComplete="postal-code"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg p-2.5 min-h-[44px] bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1264D8]"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="checkout-country" className="font-semibold text-slate-700 block mb-1">Country *</label>
                <select 
                  id="checkout-country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg p-2.5 min-h-[44px] bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1264D8]"
                >
                  <option value="Switzerland">Switzerland</option>
                  <option value="United States">United States</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="United Arab Emirates">United Arab Emirates</option>
                  <option value="Singapore">Singapore</option>
                  <option value="Japan">Japan</option>
                  <option value="Germany">Germany</option>
                  <option value="France">France</option>
                </select>
              </div>
            </div>
          </fieldset>

          {/* Section 2: Payment Options */}
          <fieldset className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
            <legend className="text-base font-bold text-[#082B59] flex items-center gap-2 px-1">
              <CreditCard className="w-5 h-5 text-[#1264D8]" aria-hidden="true" />
              <span>2. Payment Option</span>
            </legend>

            <div className="space-y-3 text-xs" role="radiogroup" aria-label="Select Payment Method">
              <label className={`flex items-start gap-3 p-3.5 border rounded-xl cursor-pointer transition-colors min-h-[44px] ${
                paymentMethod === 'card' ? 'border-[#1264D8] bg-[#EEF6FF]' : 'border-slate-200 hover:bg-slate-50'
              }`}>
                <input 
                  type="radio" 
                  name="paymentMethodOption" 
                  value="card"
                  checked={paymentMethod === 'card'}
                  onChange={() => setPaymentMethod('card')}
                  className="mt-1 accent-[#1264D8]"
                />
                <div>
                  <strong className="text-slate-900 block font-bold">Credit / Debit Card (Insured Stripe Checkout)</strong>
                  <span className="text-slate-600">Visa, MasterCard, American Express, Apple Pay supported.</span>
                </div>
              </label>

              <label className={`flex items-start gap-3 p-3.5 border rounded-xl cursor-pointer transition-colors min-h-[44px] ${
                paymentMethod === 'cod' ? 'border-[#1264D8] bg-[#EEF6FF]' : 'border-slate-200 hover:bg-slate-50'
              }`}>
                <input 
                  type="radio" 
                  name="paymentMethodOption" 
                  value="cod"
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                  className="mt-1 accent-[#1264D8]"
                />
                <div>
                  <strong className="text-slate-900 block font-bold">Cash on Delivery (COD) / White Glove Courier</strong>
                  <span className="text-slate-600">Inspect & verify authenticity with private courier before settlement.</span>
                </div>
              </label>

              <label className={`flex items-start gap-3 p-3.5 border rounded-xl cursor-pointer transition-colors min-h-[44px] ${
                paymentMethod === 'wire' ? 'border-[#1264D8] bg-[#EEF6FF]' : 'border-slate-200 hover:bg-slate-50'
              }`}>
                <input 
                  type="radio" 
                  name="paymentMethodOption" 
                  value="wire"
                  checked={paymentMethod === 'wire'}
                  onChange={() => setPaymentMethod('wire')}
                  className="mt-1 accent-[#1264D8]"
                />
                <div>
                  <strong className="text-slate-900 block font-bold">Swiss Bank Wire Transfer</strong>
                  <span className="text-slate-600">Direct wire transfer instructions will be sent via email upon placement.</span>
                </div>
              </label>
            </div>
          </fieldset>
        </div>

        {/* Right Order Summary (5 cols) */}
        <section aria-label="Order Summary" className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6">
          <h2 className="text-base font-bold text-[#082B59] border-b border-slate-100 pb-3">
            Order Summary ({cart.length} {cart.length === 1 ? 'item' : 'items'})
          </h2>

          <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
            {cart.map(item => (
              <div key={item.product.id} className="flex items-center gap-3 text-xs">
                <img 
                  src={item.product.image} 
                  srcSet={getResponsiveImageSrcSet(item.product.image)}
                  sizes="48px"
                  alt={item.product.name}
                  loading="lazy"
                  decoding="async"
                  width={48}
                  height={48}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 object-contain bg-slate-50 border border-slate-200 p-0.5 rounded-lg shrink-0"
                />
                <div className="flex-1">
                  <span className="text-[10px] font-bold text-[#1264D8] uppercase">{item.product.brand}</span>
                  <h3 className="font-semibold text-slate-900 line-clamp-1">{item.product.name}</h3>
                  <span className="text-slate-500">Qty: {item.quantity}</span>
                </div>
                <span className="font-mono font-bold text-[#082B59]">
                  ${(item.product.price * item.quantity).toLocaleString()}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-xs border-t border-slate-100 pt-3">
            <div className="flex justify-between text-slate-700">
              <span>Subtotal</span>
              <span className="font-mono font-semibold">${cartTotal.toLocaleString()}</span>
            </div>
            {appliedCoupon && (
              <div className="flex justify-between text-emerald-700 font-semibold">
                <span>Discount ({appliedCoupon.code})</span>
                <span className="font-mono">-${discountAmount.toLocaleString()}</span>
              </div>
            )}
            <div className="flex justify-between text-slate-700">
              <span>Insured International Express Shipping</span>
              <span className="text-emerald-700 font-semibold">{shippingFee === 0 ? 'FREE' : `$${shippingFee}`}</span>
            </div>
            <div className="flex justify-between text-base font-bold text-[#082B59] pt-2 border-t border-slate-200">
              <span>Total Amount</span>
              <span className="font-mono tabular-nums">${grandTotal.toLocaleString()}</span>
            </div>
          </div>

          <button 
            type="submit"
            disabled={isSubmitting}
            aria-label="Place order and authorize delivery"
            className="w-full bg-[#1264D8] hover:bg-[#082B59] text-white py-3.5 rounded-xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50 min-h-[44px]"
          >
            {isSubmitting ? (
              <span>Generating Receipt & Insuring Package...</span>
            ) : (
              <>
                <Lock className="w-4 h-4" aria-hidden="true" />
                <span>Place Order & Authorize Delivery</span>
              </>
            )}
          </button>

          <div className="flex items-center justify-center gap-2 text-[11px] text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600" aria-hidden="true" />
            <span>Guaranteed Authentic · Full 30-Day Return Warranty</span>
          </div>
        </section>
      </form>
    </div>
  );
}
