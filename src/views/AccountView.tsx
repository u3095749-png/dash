import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { User, Package, MapPin } from 'lucide-react';
import { getResponsiveImageSrcSet } from '../lib/image';

export default function AccountView() {
  const { orders, wishlist, setActiveTab } = useShop();
  const [activeTabSection, setActiveTabSection] = useState<'orders' | 'profile' | 'addresses'>('orders');

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      {/* Account Profile Header */}
      <div className="bg-[#082B59] text-white rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-[#1264D8] text-white rounded-2xl flex items-center justify-center font-extrabold text-2xl shadow-md shrink-0" aria-hidden="true">
            LS
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold">Lord Sterling</h1>
              <span className="text-[10px] bg-amber-400/20 text-amber-300 border border-amber-400/30 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                VIP Collector Status
              </span>
            </div>
            <p className="text-xs text-slate-200 mt-1">sterling@genevacollection.ch · Geneva, Switzerland</p>
          </div>
        </div>

        <div className="flex items-center gap-6 text-xs text-slate-200 bg-white/10 px-5 py-3 rounded-2xl border border-white/10">
          <div>
            <span className="text-slate-300 block text-[10px] uppercase">Orders Placed</span>
            <strong className="text-white text-sm font-mono">{orders.length}</strong>
          </div>
          <div className="h-6 w-px bg-white/20" aria-hidden="true" />
          <div>
            <span className="text-slate-300 block text-[10px] uppercase">Saved Wishlist</span>
            <strong className="text-white text-sm font-mono">{wishlist.length} Timepieces</strong>
          </div>
        </div>
      </div>

      {/* Main Account Tabs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Sidebar Nav */}
        <aside aria-label="Account Sections" className="lg:col-span-3 bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2">
          <div role="tablist" aria-label="Account Views" className="space-y-2">
            <button 
              role="tab"
              aria-selected={activeTabSection === 'orders'}
              onClick={() => setActiveTabSection('orders')}
              className={`w-full text-left p-3 rounded-xl text-xs font-bold transition-colors flex items-center gap-2.5 min-h-[44px] ${
                activeTabSection === 'orders' ? 'bg-[#1264D8] text-white' : 'text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Package className="w-4 h-4" aria-hidden="true" />
              <span>Order History ({orders.length})</span>
            </button>

            <button 
              role="tab"
              aria-selected={activeTabSection === 'profile'}
              onClick={() => setActiveTabSection('profile')}
              className={`w-full text-left p-3 rounded-xl text-xs font-bold transition-colors flex items-center gap-2.5 min-h-[44px] ${
                activeTabSection === 'profile' ? 'bg-[#1264D8] text-white' : 'text-slate-700 hover:bg-slate-200'
              }`}
            >
              <User className="w-4 h-4" aria-hidden="true" />
              <span>Collector Profile</span>
            </button>

            <button 
              role="tab"
              aria-selected={activeTabSection === 'addresses'}
              onClick={() => setActiveTabSection('addresses')}
              className={`w-full text-left p-3 rounded-xl text-xs font-bold transition-colors flex items-center gap-2.5 min-h-[44px] ${
                activeTabSection === 'addresses' ? 'bg-[#1264D8] text-white' : 'text-slate-700 hover:bg-slate-200'
              }`}
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>Vault Addresses</span>
            </button>
          </div>
        </aside>

        {/* Content Panel */}
        <main className="lg:col-span-9 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
          {activeTabSection === 'orders' && (
            <div className="space-y-6" role="tabpanel">
              <h2 className="text-lg font-bold text-[#082B59]">Your Timepiece Receipts & Orders</h2>

              {orders.length === 0 ? (
                <div className="text-center py-12 text-slate-600 space-y-3">
                  <Package className="w-12 h-12 stroke-1 text-slate-300 mx-auto" aria-hidden="true" />
                  <p className="text-sm font-bold text-[#082B59]">No orders placed yet</p>
                  <button 
                    onClick={() => setActiveTab('shop')}
                    aria-label="Shop timepiece vault"
                    className="bg-[#1264D8] text-white text-xs font-bold px-5 py-2.5 rounded-xl hover:bg-[#082B59] min-h-[44px]"
                  >
                    Shop Timepiece Vault
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map(order => (
                    <div key={order.orderId} className="border border-slate-200 rounded-2xl p-5 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 text-xs">
                        <div>
                          <strong className="text-[#082B59] font-extrabold text-sm block">Order #{order.orderId}</strong>
                          <span className="text-slate-500">Date: {order.date}</span>
                        </div>
                        <span className="bg-emerald-50 text-emerald-800 text-[11px] font-bold px-2.5 py-1 rounded-full border border-emerald-200">
                          Insured Fulfillment Verified
                        </span>
                      </div>

                      <div className="space-y-2">
                        {order.items.map(item => (
                          <div key={item.product.id} className="flex items-center justify-between text-xs">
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
                                <strong className="text-slate-900 block font-semibold">{item.product.name}</strong>
                                <span className="text-slate-500">{item.product.brand} · Qty: {item.quantity}</span>
                              </div>
                            </div>
                            <span className="font-mono font-bold text-[#082B59]">${(item.product.price * item.quantity).toLocaleString()}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2 border-t border-slate-100 flex justify-between text-xs font-bold text-[#082B59]">
                        <span>Grand Total Paid</span>
                        <span className="font-mono tabular-nums">${order.total.toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTabSection === 'profile' && (
            <div className="space-y-4 text-xs" role="tabpanel">
              <h2 className="text-lg font-bold text-[#082B59]">Collector Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                  <span className="text-slate-600 block">Full Name</span>
                  <strong className="text-slate-900 text-sm">Lord Sterling</strong>
                </div>
                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                  <span className="text-slate-600 block">Email Address</span>
                  <strong className="text-slate-900 text-sm">sterling@genevacollection.ch</strong>
                </div>
                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                  <span className="text-slate-600 block">Preferred Currency</span>
                  <strong className="text-slate-900 text-sm">USD ($) / CHF</strong>
                </div>
                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                  <span className="text-slate-600 block">Concierge Priority</span>
                  <strong className="text-[#1264D8] text-sm">Level 1 VIP Geneva Desk</strong>
                </div>
              </div>
            </div>
          )}

          {activeTabSection === 'addresses' && (
            <div className="space-y-4 text-xs" role="tabpanel">
              <h2 className="text-lg font-bold text-[#082B59]">Saved Shipping Vault Addresses</h2>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                <div className="flex items-center justify-between">
                  <strong className="text-[#082B59] font-bold">Default Geneva Address</strong>
                  <span className="text-[10px] bg-blue-100 text-[#1264D8] font-bold px-2 py-0.5 rounded">Primary</span>
                </div>
                <p className="text-slate-700">42 Rue du Rhône, 1204 Geneva, Switzerland</p>
                <p className="text-slate-600">+41 22 819 9000</p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
