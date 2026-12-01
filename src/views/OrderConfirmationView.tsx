import React from 'react';
import { useShop } from '../context/ShopContext';
import { getResponsiveImageSrcSet } from '../lib/image';
import { CheckCircle2, Package, Printer, ArrowRight } from 'lucide-react';

export default function OrderConfirmationView() {
  const { lastOrder, setActiveTab } = useShop();

  if (!lastOrder) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[#082B59]">No Recent Order Found</h1>
        <button 
          onClick={() => setActiveTab('shop')} 
          aria-label="Explore watch catalog"
          className="bg-[#1264D8] text-white text-xs font-bold px-6 py-3.5 rounded-xl min-h-[44px]"
        >
          Explore Watches
        </button>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 space-y-8">
      
      {/* Confirmation Header */}
      <div className="bg-[#EEF6FF] border border-blue-200 rounded-2xl p-8 text-center space-y-3">
        <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" aria-hidden="true" />
        <h1 className="text-3xl font-extrabold text-[#082B59]">Order Confirmed</h1>
        <p className="text-xs text-slate-700 max-w-md mx-auto">
          Thank you for your business. Your order <strong>{lastOrder.orderId}</strong> has been registered with our Geneva vault and is being prepared for insured courier dispatch.
        </p>
        <div className="inline-block bg-white text-[#082B59] font-mono text-xs px-4 py-2 rounded-lg border border-blue-200 shadow-2xs font-bold">
          Tracking ID: CHN-EXPRESS-994827-SWISS
        </div>
      </div>

      {/* Shipment Status Timeline */}
      <section aria-label="Shipment Timeline" className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
        <h2 className="text-sm font-bold text-[#082B59] flex items-center gap-2">
          <Package className="w-4 h-4 text-[#1264D8]" aria-hidden="true" />
          <span>Fulfillment & Dispatch Progress</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
          <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl">
            <span className="text-[10px] uppercase font-bold text-emerald-800 block">Step 1</span>
            <strong className="text-emerald-950 block font-bold mt-1">Order Received</strong>
            <span className="text-emerald-700 text-[11px]">{lastOrder.date}</span>
          </div>

          <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-xl">
            <span className="text-[10px] uppercase font-bold text-[#1264D8] block">Step 2</span>
            <strong className="text-[#082B59] block font-bold mt-1">12-Point Inspection</strong>
            <span className="text-slate-600 text-[11px]">Geneva Vault</span>
          </div>

          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl opacity-75">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Step 3</span>
            <strong className="text-slate-800 block font-bold mt-1">Insured Transit</strong>
            <span className="text-slate-500 text-[11px]">DHL Priority</span>
          </div>

          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl opacity-75">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Step 4</span>
            <strong className="text-slate-800 block font-bold mt-1">Signature Delivery</strong>
            <span className="text-slate-500 text-[11px]">Estimated 2–4 Days</span>
          </div>
        </div>
      </section>

      {/* Order Itemized Receipt */}
      <section aria-label="Receipt Details" className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="text-base font-bold text-[#082B59]">Receipt Details</h2>
          <button 
            onClick={handlePrint} 
            aria-label="Print order confirmation receipt"
            className="flex items-center gap-1.5 text-xs text-slate-700 hover:text-[#1264D8] min-h-[36px] px-2 rounded"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>Print Receipt</span>
          </button>
        </div>

        <div className="space-y-3">
          {lastOrder.items.map(item => (
            <div key={item.product.id} className="flex items-center justify-between text-xs py-2 border-b border-slate-50">
              <div className="flex items-center gap-3">
                <img 
                  src={item.product.image} 
                  srcSet={getResponsiveImageSrcSet(item.product.image)}
                  sizes="40px"
                  alt={item.product.name}
                  loading="lazy"
                  decoding="async"
                  width={40}
                  height={40}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 object-contain bg-slate-50 rounded border border-slate-200 p-0.5"
                />
                <div>
                  <h3 className="text-slate-900 block font-bold">{item.product.name}</h3>
                  <span className="text-slate-500">{item.product.brand} · Qty: {item.quantity}</span>
                </div>
              </div>
              <span className="font-mono font-bold text-[#082B59]">${(item.product.price * item.quantity).toLocaleString()}</span>
            </div>
          ))}
        </div>

        <div className="text-xs space-y-1.5 pt-3 text-slate-700">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="font-mono font-semibold">${lastOrder.subtotal.toLocaleString()}</span>
          </div>
          {lastOrder.discount > 0 && (
            <div className="flex justify-between text-emerald-700 font-semibold">
              <span>Promo Discount Applied</span>
              <span className="font-mono">-${lastOrder.discount.toLocaleString()}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span>Insured International Express Shipping</span>
            <span className="text-emerald-700 font-semibold">{lastOrder.shipping === 0 ? 'FREE' : `$${lastOrder.shipping}`}</span>
          </div>
          <div className="flex justify-between text-base font-bold text-[#082B59] pt-2 border-t border-slate-200">
            <span>Total Paid</span>
            <span className="font-mono tabular-nums">${lastOrder.total.toLocaleString()}</span>
          </div>
        </div>
      </section>

      <div className="text-center">
        <button 
          onClick={() => { setActiveTab('shop'); window.scrollTo(0, 0); }}
          aria-label="Continue shopping watch collection"
          className="bg-[#1264D8] text-white text-xs font-bold px-8 py-3.5 rounded-xl hover:bg-[#082B59] transition-colors inline-flex items-center gap-2 shadow-md min-h-[44px]"
        >
          <span>Continue Shopping Timepieces</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

    </div>
  );
}
