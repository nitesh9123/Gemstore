import React, { useState } from 'react';
import { ShoppingBag, ArrowRight, Star, Info } from 'lucide-react';

export function ProductDetail() {
  const [volume, setVolume] = useState('50ML');

  return (
    <div className="min-h-screen pt-20 bg-[#fcfcfc] overflow-hidden flex flex-col md:flex-row">
      {/* Left Sidebar - Product Info */}
      <aside className="w-full md:w-[360px] h-full flex flex-col p-8 md:p-12 z-20 space-y-12 md:fixed md:left-0 md:top-20 md:bottom-0 md:overflow-y-auto bg-white/50 backdrop-blur-sm border-r border-black/5">
        <div className="space-y-4">
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-gray-400 font-bold">L'Essence Collection</h3>
          <h1 className="text-5xl md:text-6xl font-light tracking-tighter uppercase leading-none text-primary font-display">
            GEM<br/><span className="font-bold">ESSENCE</span>
          </h1>
          <div className="flex items-center gap-3 mt-6">
            <div className="relative flex items-center justify-center w-3 h-3">
              <div className="absolute w-full h-full bg-emerald-400 rounded-full animate-ping opacity-75"></div>
              <div className="relative w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
            </div>
            <span className="text-[9px] uppercase tracking-[0.2em] text-emerald-600 font-bold">Limited Artisanal Pour</span>
          </div>
        </div>

        <div className="space-y-8">
          <h4 className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-bold">Volume Configuration</h4>
          <div className="flex gap-3">
            {['50ML', '100ML', '250ML'].map((v) => (
              <button 
                key={v}
                onClick={() => setVolume(v)}
                className={`flex-1 py-4 text-[11px] font-bold tracking-widest transition-all border ${
                  volume === v 
                    ? 'bg-black text-white border-black' 
                    : 'bg-transparent text-gray-400 border-gray-200 hover:border-black hover:text-black'
                }`}
              >
                {v}
              </button>
            ))}
          </div>
          <p className="text-[10px] text-gray-400 font-medium italic">Hand-blown glass bottle with magnetic gold-plated cap.</p>
        </div>

        <div className="space-y-6">
          <h4 className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-bold">Olfactory Pyramid</h4>
          <div className="space-y-3">
            {[
              { label: 'Top Notes', value: 'Bergamot, Saffron' },
              { label: 'Heart Notes', value: 'Damask Rose, Amber' },
              { label: 'Base Notes', value: 'Agarwood, Musk' }
            ].map((note) => (
              <div key={note.label} className="flex items-center justify-between border-b border-black/5 pb-2">
                <span className="text-[11px] font-medium tracking-wider text-gray-500">{note.label}</span>
                <span className="text-[11px] font-bold">{note.value}</span>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Center - Product Image */}
      <section className="flex-1 relative min-h-[60vh] md:ml-[360px] md:mr-[380px] flex items-center justify-center bg-[#fcfcfc]">
        <div className="relative w-full h-full flex items-center justify-center p-12">
          <div className="absolute inset-0 bg-gradient-to-b from-white/50 to-transparent pointer-events-none"></div>
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBr-QU2zQBLrme_6sSxHEsXGEiAtDSeFQMkuNOXg1DohTd8Tuhr4sDPSr-DWgllPJjDBOPwuHjA8LNFu01BWwWB7Do0goWQtT7QSjxE-3nINNfGlr_cL63j9sAO9q8LQepH5mCfamgEijgAVO65RPvPwKRc067o3KR6GIPwjzHaOlBkufuaV808MgQc_7l_DtqVVjEOeGaAbqzXqkSxZ6KeOZWGZNCbq3bQf2UpjocUN9H9_dIi34eu5Jj1T4g9m8jMUBMbSuhTqsf_" 
            alt="Luxury Perfume" 
            className="max-w-[80%] max-h-[70vh] object-contain drop-shadow-2xl transition-transform duration-700 hover:scale-105"
          />
          <div className="absolute bottom-24 left-1/2 -translate-x-1/2 w-[40%] h-8 bg-black/5 blur-3xl rounded-full"></div>
        </div>
        
        {/* Floating Controls */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 bg-white/80 border border-black/5 backdrop-blur-xl p-1.5 rounded-full shadow-lg">
          {['view_in_ar', 'light_mode', '360', 'zoom_in'].map((icon) => (
            <button key={icon} className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-black transition-colors rounded-full hover:bg-black/5">
              <span className="material-symbols-outlined font-light text-lg">{icon}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Right Sidebar - Pricing & Actions */}
      <aside className="w-full md:w-[380px] h-full flex flex-col p-8 md:p-12 z-20 space-y-12 md:fixed md:right-0 md:top-20 md:bottom-0 md:overflow-y-auto bg-[#f5f5f5]/30 border-l border-black/5">
        <div className="space-y-2">
          <h4 className="text-[10px] uppercase tracking-[0.4em] text-gray-400 font-bold">Prestige Pricing</h4>
          <div className="text-5xl font-light tracking-tighter font-display">$425.00</div>
          <p className="text-[10px] text-gray-400 font-medium tracking-widest uppercase">Signature Edition / Complimentary Shipping</p>
        </div>

        <div className="space-y-6">
          <h4 className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-bold">Artisanship & Details</h4>
          <div className="space-y-8">
            {[
              { icon: 'opacity', title: 'Liquid Physics', desc: 'High-viscosity essential oil blend with suspended gold micro-shimmer.' },
              { icon: 'diamond', title: 'Glass Mastery', desc: 'Multi-faceted crystalline glass container with 0.5mm precision-cut edges.' },
              { icon: 'history_edu', title: 'Provenance', desc: 'Formulated in the heart of Grasse, France. Aged for 12 months in oak casks.' }
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-5">
                <span className="material-symbols-outlined text-emerald-600 text-2xl font-light">{item.icon}</span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest mb-1.5">{item.title}</p>
                  <p className="text-xs text-gray-500 font-medium leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-black/5 mt-auto">
          <button className="w-full flex items-center justify-between p-5 border border-black/5 bg-white hover:bg-black/5 transition-all group rounded-xl mb-6">
            <span className="text-[10px] uppercase font-bold tracking-[0.2em]">Sustainability Commitments</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <div className="flex gap-4">
            <button className="flex-1 py-4 border border-black/10 hover:bg-black/5 text-[10px] font-bold uppercase tracking-widest rounded-xl transition-all">
              Wishlist
            </button>
            <button className="flex-[2] py-4 bg-black text-white text-[10px] font-bold uppercase tracking-widest rounded-xl hover:bg-gray-800 transition-all shadow-xl shadow-black/10">
              Acquire Now
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
