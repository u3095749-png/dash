import React from 'react';
import { ShieldCheck, Award, Globe } from 'lucide-react';

export default function AboutView() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-12">
      {/* Hero Header */}
      <div className="bg-[#082B59] text-white rounded-3xl p-8 lg:p-14 shadow-2xl relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-4">
          <span className="text-xs uppercase font-bold tracking-widest text-blue-200">SWISS & INTERNATIONAL HOROLOGY HERITAGE</span>
          <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight">Curating Timeless Horological Masterpieces</h1>
          <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
            Founded in Geneva, Chronos was established to provide collectors worldwide with direct access to pristine, certified luxury timepieces from top Swiss and Japanese manufactures.
          </p>
        </div>
      </div>

      {/* 3 Pillar Grid */}
      <section aria-label="Our Core Commitments" className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <ShieldCheck className="w-8 h-8 text-[#1264D8]" aria-hidden="true" />
          <h2 className="text-base font-bold text-[#082B59]">100% original </h2>
          <p className="text-xs text-slate-700 leading-relaxed">
            Every timepiece is inspected by certified master watchmakers and backed by original international manufacturer warranties.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <Globe className="w-8 h-8 text-[#1264D8]" aria-hidden="true" />
          <h2 className="text-base font-bold text-[#082B59]">Insured Global Dispatch</h2>
          <p className="text-xs text-slate-700 leading-relaxed">
            Worldwide express delivery in armored tamper-proof packaging with full transit insurance and signature verification.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <Award className="w-8 h-8 text-[#1264D8]" aria-hidden="true" />
          <h2 className="text-base font-bold text-[#082B59]">Private Concierge Service</h2>
          <p className="text-xs text-slate-700 leading-relaxed">
            Dedicated watch specialists in Geneva, New York, and Tokyo available for private consultations and bespoke sourcing requests.
          </p>
        </div>
      </section>

      {/* Chronos Horology Timeline */}
      <section aria-label="Heritage Milestones" className="bg-slate-50 border border-slate-200 rounded-2xl p-8 space-y-6">
        <h2 className="text-2xl font-bold text-[#082B59]">Horological Excellence Timeline</h2>
        <div className="space-y-4 text-xs">
          <div className="flex gap-4 items-start">
            <span className="font-mono font-bold text-[#1264D8] text-sm shrink-0 w-16">1998</span>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Geneva Vault Establishment</h3>
              <p className="text-slate-600 mt-0.5">Established private boutique on Rue du Rhône servicing elite European collectors.</p>
            </div>
          </div>
          <div className="flex gap-4 items-start pt-3 border-t border-slate-200">
            <span className="font-mono font-bold text-[#1264D8] text-sm shrink-0 w-16">2012</span>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Global Digital Purveyor Launch</h3>
              <p className="text-slate-600 mt-0.5">Expanded online platform bringing certified Swiss luxury watches to 45 countries.</p>
            </div>
          </div>
          <div className="flex gap-4 items-start pt-3 border-t border-slate-200">
            <span className="font-mono font-bold text-[#1264D8] text-sm shrink-0 w-16">2026</span>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Next-Gen Insured Collector Platform</h3>
              <p className="text-slate-600 mt-0.5">Pioneered instant authentication passports and express white-glove courier delivery.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
