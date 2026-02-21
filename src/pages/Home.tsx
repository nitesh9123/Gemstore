import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Home() {
  return (
    <div className="min-h-screen bg-[#F2F2F2]">
      <main className="relative min-h-screen flex flex-col md:flex-row items-center pt-20">
        {/* Left Content */}
        <div className="flex-1 px-8 md:px-24 py-12 z-10">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 mb-10">
              <span className="w-1.5 h-1.5 rounded-full bg-black"></span>
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase">SS/24 SEASONAL DROP</span>
            </div>
            
            <h1 className="text-8xl md:text-[10rem] font-bold leading-[0.8] tracking-tighter mb-10 font-display">
              ELITE<br/>
              <span className="text-black/20">SERIES</span>
            </h1>
            
            <p className="text-lg text-black/60 font-medium leading-relaxed mb-12 max-w-sm">
              A curated collection of essential lifestyle goods. Merging industrial precision with high-fashion silhouettes.
            </p>
            
            <div className="flex flex-wrap gap-6 items-center">
              <Link to="/collection" className="group flex items-center justify-center gap-6 px-10 py-5 bg-black text-white font-bold rounded-full transition-all hover:pr-12">
                <span className="tracking-widest text-xs">SHOP COLLECTION</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
              </Link>
              <button className="flex items-center gap-3 px-8 py-5 border border-black/10 rounded-full hover:bg-black/5 transition-all text-xs font-bold tracking-widest">
                <span>LOOKBOOK</span>
              </button>
            </div>
            
            <div className="grid grid-cols-3 gap-12 mt-24 border-t border-black/5 pt-12">
              <div>
                <div className="text-[10px] text-black/40 uppercase tracking-widest mb-2 font-bold">Materials</div>
                <div className="text-2xl font-bold tracking-tighter italic font-display">SUSTAINABLE</div>
              </div>
              <div>
                <div className="text-[10px] text-black/40 uppercase tracking-widest mb-2 font-bold">Origin</div>
                <div className="text-2xl font-bold tracking-tighter italic font-display">ITALY</div>
              </div>
              <div>
                <div className="text-[10px] text-black/40 uppercase tracking-widest mb-2 font-bold">Availability</div>
                <div className="text-2xl font-bold tracking-tighter italic font-display">LIMITED</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right Image */}
        <div className="flex-1 relative w-full h-[50vh] md:h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/0 via-white/40 to-white/0"></div>
          
          {/* Interactive Hotspot */}
          <div className="absolute inset-0 z-20 pointer-events-none">
            <div className="absolute top-1/4 right-1/4 group pointer-events-auto cursor-help">
              <div className="w-8 h-8 rounded-full border border-black/10 bg-white/50 backdrop-blur flex items-center justify-center transition-transform group-hover:scale-110">
                <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
              </div>
              <div className="absolute left-12 top-1/2 -translate-y-1/2 w-56 opacity-0 group-hover:opacity-100 transition-all duration-700 translate-x-4 group-hover:translate-x-0">
                <div className="bg-white/90 border border-black/5 p-4 rounded-xl shadow-xl backdrop-blur-xl">
                  <h4 className="text-[10px] font-black uppercase tracking-widest mb-1">Precision Craft</h4>
                  <p className="text-[11px] text-black/60 leading-relaxed">Each element is hand-assembled in our atelier with surgical attention to detail.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative w-full h-full flex items-center justify-center scale-110 md:scale-125">
             <div className="absolute bottom-1/4 w-3/4 h-8 bg-black/10 blur-3xl rounded-[100%] opacity-40"></div>
             <img 
               src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrn2Vtv0_V6OeBgVyJntDci7qM5b_SaNaF_XTq4GslxhRRMyBw5qwcRtPQd5u8woBRmacmOqdt_ot6v3CR6jWQR8WR0vSVmvooA1Y1yi0YSwcmKZmiYhz84HzOMm-_2O6e4xl30Ij4QBP6TCv-3tIizCNKVV16dofSPiJMn_j708kpZWxV3xhhM-KZ8zBzeRUXBcYnuezg41xN0k_TqLHthvHlzxif1VwD-oh3-jIk5e2iwWv6Kgu2D9bYW0VuMyU-TE_b2yqxeO3f" 
               alt="High-end studio product" 
               className="w-auto h-[450px] md:h-[650px] object-contain relative z-10 transition-transform hover:-translate-y-4 duration-1000 ease-in-out"
             />
          </div>
        </div>
      </main>
      
      {/* Ticker */}
      <div className="fixed bottom-0 w-full bg-white border-t border-black/5 py-4 overflow-hidden z-20">
        <div className="flex whitespace-nowrap gap-16 text-[9px] font-black tracking-[0.4em] text-black/30 uppercase animate-marquee">
          <div className="flex items-center gap-6"><span>CURATED LIFESTYLE</span><span className="w-1 h-1 bg-black rounded-full"></span></div>
          <div className="flex items-center gap-6"><span>PREMIUM TEXTURES</span><span className="w-1 h-1 bg-black rounded-full"></span></div>
          <div className="flex items-center gap-6"><span>LIMITED EDITION</span><span className="w-1 h-1 bg-black rounded-full"></span></div>
          <div className="flex items-center gap-6"><span>GLOBAL SHIPPING</span><span className="w-1 h-1 bg-black rounded-full"></span></div>
          <div className="flex items-center gap-6"><span>CURATED LIFESTYLE</span><span className="w-1 h-1 bg-black rounded-full"></span></div>
          <div className="flex items-center gap-6"><span>PREMIUM TEXTURES</span><span className="w-1 h-1 bg-black rounded-full"></span></div>
          <div className="flex items-center gap-6"><span>LIMITED EDITION</span><span className="w-1 h-1 bg-black rounded-full"></span></div>
        </div>
      </div>
    </div>
  );
}
