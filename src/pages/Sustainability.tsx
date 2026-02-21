import React from 'react';
import { ArrowRight, QrCode } from 'lucide-react';

export function Sustainability() {
  return (
    <div className="min-h-screen pt-20 bg-[#F9F8F6]">
      <main className="relative min-h-screen pt-12">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 py-12">
          {/* Left Column */}
          <div className="lg:col-span-4 space-y-10 z-10">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <span className="h-px w-8 bg-[#2D4B3E]"></span>
                <span className="text-[10px] font-bold text-[#2D4B3E] tracking-[0.2em] uppercase">Material Science Division</span>
              </div>
              <h1 className="text-6xl font-serif italic leading-[0.9]">Circular<br/><span className="not-italic text-primary font-display">Lab 01</span></h1>
              <p className="text-gray-500 text-[13px] leading-relaxed max-w-xs font-light">
                Redefining luxury through architectural reuse. Our material synthesis process achieves circularity by transmuting post-consumer waste into high-performance lifestyle assets.
              </p>
            </div>

            <div className="bg-white border border-black/[0.03] shadow-sm rounded-2xl p-8 space-y-10">
              <div className="relative">
                <div className="flex justify-between items-end mb-4">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Recycled Integrity</span>
                  <span className="text-3xl font-light text-primary font-display">92.4%</span>
                </div>
                <div className="h-[2px] w-full bg-black/[0.05] rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-[92.4%]"></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter mb-1">Carbon Offset</div>
                  <div className="text-2xl font-medium font-display">-14.2kg</div>
                  <div className="text-[9px] text-[#2D4B3E] mt-1 font-semibold">Net Neutral Process</div>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter mb-1">Water Recovery</div>
                  <div className="text-2xl font-medium font-display">580L</div>
                  <div className="text-[9px] text-[#2D4B3E] mt-1 font-semibold">Closed-loop H2O</div>
                </div>
              </div>

              <div className="pt-8 border-t border-black/[0.03]">
                <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-6">Process Analysis</h4>
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium">Polymer Extraction</span>
                    <span className="text-[11px] font-mono text-gray-400">Stage 01</span>
                  </div>
                  <div className="h-[1px] w-full bg-black/[0.05]">
                    <div className="h-full bg-primary w-full"></div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium">Kinetic Molding</span>
                    <span className="text-[11px] font-mono text-gray-400">In Progress</span>
                  </div>
                  <div className="h-[1px] w-full bg-black/[0.05]">
                    <div className="h-full bg-primary w-[65%]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Center Image */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[600px]">
            <div className="relative w-full aspect-[4/5] group">
              <div className="absolute inset-0 bg-white shadow-xl rounded-3xl overflow-hidden border border-black/[0.02]"></div>
              <div className="absolute inset-0 flex items-center justify-center p-12">
                <img 
                  alt="Sneaker Sole Tech" 
                  className="w-full h-auto object-contain drop-shadow-xl transition-transform duration-1000 group-hover:scale-105" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrn2Vtv0_V6OeBgVyJntDci7qM5b_SaNaF_XTq4GslxhRRMyBw5qwcRtPQd5u8woBRmacmOqdt_ot6v3CR6jWQR8WR0vSVmvooA1Y1yi0YSwcmKZmiYhz84HzOMm-_2O6e4xl30Ij4QBP6TCv-3tIizCNKVV16dofSPiJMn_j708kpZWxV3xhhM-KZ8zBzeRUXBcYnuezg41xN0k_TqLHthvHlzxif1VwD-oh3-jIk5e2iwWv6Kgu2D9bYW0VuMyU-TE_b2yqxeO3f"
                />
                
                {/* Floating Cards */}
                <div className="absolute top-12 right-12 w-28 h-28 bg-white p-1 rounded-sm shadow-xl border border-black/[0.05] -rotate-3 transition-transform hover:rotate-0 hover:scale-110 duration-500">
                  <div className="w-full h-full bg-gray-200 grayscale overflow-hidden">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLrXkcPwYMbQOMmjmGJ5NPbbBUwV8j2FwmyVluDduXqSVcQzhaSZ1Nvj-njY0v19fR3v-p3kmsHbS82XZ6Sc4IMenbbRQOnuZIvMQW4EQIYXPj_249wbzXpm64sfhvFHF-ZPSgCg48XCjODnB_uejYYbo8FzL5UhYoGzPr5mE4dipbIK8aqjQWUXTQOHUJFpeyvhqyd9eKiaR0z1ooWnrOyMPLzB6EzMQKAehuYq4X7CVODs0svHf9ePoI4aOYNnsGcvC4_noL4hfu" className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 text-[8px] font-bold tracking-widest uppercase">P_Waste 01</div>
                </div>
                
                <div className="absolute bottom-12 left-12 w-36 h-36 bg-white p-1 rounded-sm shadow-xl border border-black/[0.05] rotate-6 transition-transform hover:rotate-0 hover:scale-110 duration-500">
                  <div className="w-full h-full bg-gray-200 grayscale overflow-hidden">
                     <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrn2Vtv0_V6OeBgVyJntDci7qM5b_SaNaF_XTq4GslxhRRMyBw5qwcRtPQd5u8woBRmacmOqdt_ot6v3CR6jWQR8WR0vSVmvooA1Y1yi0YSwcmKZmiYhz84HzOMm-_2O6e4xl30Ij4QBP6TCv-3tIizCNKVV16dofSPiJMn_j708kpZWxV3xhhM-KZ8zBzeRUXBcYnuezg41xN0k_TqLHthvHlzxif1VwD-oh3-jIk5e2iwWv6Kgu2D9bYW0VuMyU-TE_b2yqxeO3f" className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 text-[8px] font-bold tracking-widest uppercase">R_Scrap 04</div>
                </div>
              </div>
              
              <div className="absolute top-6 left-6 flex flex-col gap-1">
                <div className="text-[9px] font-mono text-gray-400">OBJECT_REF: SL_24_90</div>
                <div className="text-[9px] font-mono text-gray-400">MESH_RES: HIGH_FIDELITY</div>
              </div>
              
              <div className="absolute bottom-8 right-8 text-right">
                <div className="text-[10px] font-bold tracking-[0.3em] text-primary uppercase">Studio View</div>
                <div className="text-[8px] text-gray-400 mt-1">SAMPLED AT 2048 SAMPLES</div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-3 space-y-8 z-10">
            <div className="bg-white border border-black/[0.03] shadow-sm rounded-2xl p-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary">Composition</h3>
                <span className="material-symbols-outlined text-gray-400 text-sm">science</span>
              </div>
              
              <div className="space-y-8">
                {[
                  { name: 'Purified Sea-Polymer', pct: '45.0%', desc: 'Neutralized marine plastics reorganized for structural resilience.' },
                  { name: 'Vulcanized Scrap', pct: '38.2%', desc: 'Reprocessed manufacturing off-cuts for kinetic dampening.' },
                  { name: 'Organic Bio-Binder', pct: '16.8%', desc: 'Starch-derived bonding agents for zero-toxic assembly.' }
                ].map((item) => (
                  <div key={item.name} className="group cursor-default">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-semibold">{item.name}</span>
                      <span className="text-[10px] font-mono text-gray-400">{item.pct}</span>
                    </div>
                    <p className="text-[11px] text-gray-400 leading-relaxed font-light">{item.desc}</p>
                    <div className="mt-3 h-[1px] w-0 group-hover:w-full bg-primary transition-all duration-500"></div>
                  </div>
                ))}
              </div>
              
              <button className="w-full mt-10 py-4 bg-primary text-white rounded-sm text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-black/90 transition-all">
                Full Lab Report
              </button>
            </div>
            
            <div className="p-8 border border-black/[0.03] rounded-2xl bg-white/50 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-4">
                <QrCode className="w-4 h-4" />
                <div className="text-[10px] font-bold tracking-widest uppercase">Digital Passport</div>
              </div>
              <p className="text-[11px] text-gray-400 leading-relaxed italic">
                Every element is traceable via blockchain authentication. Secure the ownership history of your materials through our NFC-embedded interface.
              </p>
            </div>
          </div>
        </div>
      </main>
      
      {/* Marquee Footer */}
      <div className="fixed bottom-0 w-full bg-white/80 border-t border-black/[0.03] py-4 overflow-hidden backdrop-blur-md z-50">
        <div className="flex whitespace-nowrap gap-20 text-[9px] font-bold tracking-[0.5em] text-gray-400 uppercase animate-marquee">
          <div className="flex items-center gap-4"><span>Recycled Bio-Polyester</span><span className="text-primary">GS-V1.04</span></div>
          <div className="flex items-center gap-4"><span>Zero-Carbon Logistics</span><span className="text-[#2D4B3E]">ACTIVE</span></div>
          <div className="flex items-center gap-4"><span>Circular Economy Certified</span><span className="text-primary">2024</span></div>
          <div className="flex items-center gap-4"><span>Ethical Labor Protocol</span><span className="text-[#2D4B3E]">SECURED</span></div>
        </div>
      </div>
    </div>
  );
}
