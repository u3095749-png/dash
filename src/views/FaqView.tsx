import React, { useState } from 'react';
import { FAQS } from '../data/products';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FaqView() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 space-y-8">
      <div className="text-center space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[#1264D8]">FREQUENTLY ASKED QUESTIONS</span>
        <h1 className="text-3xl font-extrabold text-[#082B59]">Everything You Need to Know</h1>
        <p className="text-xs text-slate-600">Authenticity, shipping guarantees, and international warranty information.</p>
      </div>

      <div className="space-y-4">
        {FAQS.map((faq, idx) => {
          const isOpen = openIdx === idx;

          return (
            <div 
              key={idx}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs transition-all"
            >
              <button 
                onClick={() => toggle(idx)}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${idx}`}
                className="w-full text-left p-5 flex items-center justify-between gap-4 font-bold text-sm text-[#082B59] hover:text-[#1264D8] transition-colors min-h-[48px]"
              >
                <div className="flex items-center gap-2.5">
                  <HelpCircle className="w-4 h-4 text-[#1264D8] shrink-0" aria-hidden="true" />
                  <span>{faq.question}</span>
                </div>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180 text-[#1264D8]' : 'text-slate-500'}`} aria-hidden="true" />
              </button>

              {isOpen && (
                <div id={`faq-answer-${idx}`} className="px-5 pb-5 pt-1 text-xs text-slate-700 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                  <span className="text-[10px] uppercase font-bold text-[#1264D8] tracking-wider block mb-1">
                    {faq.category}
                  </span>
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
