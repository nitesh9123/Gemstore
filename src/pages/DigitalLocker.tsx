import React from 'react';
import { Diamond, CheckCircle, TrendingUp, History, Rotate3d, Maximize, Download, Shield } from 'lucide-react';

export function DigitalLocker() {
  return (
    <div className="min-h-screen pt-20 bg-[#FDFDFD] overflow-hidden flex">
      {/* Sidebar */}
      <aside className="w-[380px] border-r border-gray-100 p-10 flex flex-col gap-10 z-10 overflow-y-auto bg-white/50">
        <div>
          <h2 className="text-[10px] font-bold tracking-[0.3em] text-gray-400 mb-8 uppercase">Portfolio Analytics</h2>
          <div className="space-y-6">
            <div className="bg-white/70 backdrop-blur-md border border-gray-100 rounded-2xl p-6 shadow-sm group transition-all hover:shadow-lg">
              <div className="flex justify-between items-start mb-1">
                <span className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">Drops Secured</span>
                <CheckCircle className="w-5 h-5 text-emerald-500" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-light font-display">14</span>
                <span className="text-gray-400 text-sm tracking-widest">/ 20</span>
              </div>
              <div className="mt-5 w-full bg-gray-100 h-[2px] rounded-full overflow-hidden">
                <div className="w-[70%] h-full bg-emerald-500"></div>
              </div>
            </div>
            
            <div className="bg-white/70 backdrop-blur-md border border-gray-100 rounded-2xl p-6 shadow-sm group transition-all hover:shadow-lg">
              <div className="flex justify-between items-start mb-1">
                <span className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">Valuation Index</span>
                <div className="flex items-center gap-1 text-emerald-500 text-[11px] font-bold">
                  <TrendingUp className="w-3 h-3" />
                  <span>24.8%</span>
                </div>
              </div>
              <div className="text-3xl font-light font-display">$12,480.00</div>
              <div className="h-16 mt-6 w-full relative">
                <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 200 60">
                  <path d="M0 50 L 30 45 L 60 48 L 90 30 L 120 35 L 150 15 L 200 10" fill="none" stroke="#10b981" strokeLinecap="round" strokeWidth="1.5"></path>
                  <path d="M0 50 L 30 45 L 60 48 L 90 30 L 120 35 L 150 15 L 200 10 V 60 H 0 Z" fill="url(#chart-gradient)" opacity="0.1"></path>
                  <defs>
                    <linearGradient id="chart-gradient" x1="0%" x2="0%" y1="0%" y2="100%">
                      <stop offset="0%" stopColor="#10b981" stopOpacity="1"></stop>
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0"></stop>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
            
            <div className="p-5 border border-emerald-500/20 bg-emerald-500/5 rounded-2xl">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                <span className="text-[9px] font-bold text-emerald-600 tracking-[0.2em] uppercase">Priority Access Active</span>
              </div>
              <p className="text-[11px] text-gray-500 leading-relaxed">
                Early entrance window for 'THE OBSIDIAN' collection opens in 14 hours. 
              </p>
            </div>
          </div>
        </div>
        
        <div className="mt-auto">
          <h3 className="text-[10px] font-bold tracking-[0.3em] text-gray-400 mb-5 uppercase">Recent Activity</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-9 h-9 rounded-full bg-gray-50 flex items-center justify-center border border-gray-100">
                <History className="w-4 h-4 text-gray-400" />
              </div>
              <div className="flex-1">
                <div className="text-[11px] font-bold text-primary">Certificate Issued</div>
                <div className="text-gray-400 text-[10px]">Asset #0048 Verify</div>
              </div>
              <div className="text-[10px] font-mono text-gray-400">12:40</div>
            </div>
          </div>
        </div>
      </aside>
      
      {/* Main Content */}
      <section className="flex-1 relative flex flex-col items-center justify-center p-12 bg-[#FDFDFD]">
        <div className="relative w-full max-w-2xl h-[75vh] bg-gradient-to-br from-white to-gray-50 border border-gray-100 rounded-3xl flex items-center justify-center group shadow-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-white/40 to-white/10 pointer-events-none"></div>
          <div className="absolute bottom-16 w-1/2 h-8 bg-black/5 blur-3xl rounded-full opacity-30"></div>
          
          <div className="relative z-10 transition-transform duration-1000 group-hover:scale-105">
            <img 
              alt="Rare Sneaker Asset" 
              className="w-auto h-[480px] object-contain drop-shadow-xl" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrn2Vtv0_V6OeBgVyJntDci7qM5b_SaNaF_XTq4GslxhRRMyBw5qwcRtPQd5u8woBRmacmOqdt_ot6v3CR6jWQR8WR0vSVmvooA1Y1yi0YSwcmKZmiYhz84HzOMm-_2O6e4xl30Ij4QBP6TCv-3tIizCNKVV16dofSPiJMn_j708kpZWxV3xhhM-KZ8zBzeRUXBcYnuezg41xN0k_TqLHthvHlzxif1VwD-oh3-jIk5e2iwWv6Kgu2D9bYW0VuMyU-TE_b2yqxeO3f"
            />
            <img 
              alt="" 
              className="w-auto h-[480px] object-contain opacity-[0.03] blur-md scale-y-[-0.6] absolute -bottom-3/4 left-0 pointer-events-none" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrn2Vtv0_V6OeBgVyJntDci7qM5b_SaNaF_XTq4GslxhRRMyBw5qwcRtPQd5u8woBRmacmOqdt_ot6v3CR6jWQR8WR0vSVmvooA1Y1yi0YSwcmKZmiYhz84HzOMm-_2O6e4xl30Ij4QBP6TCv-3tIizCNKVV16dofSPiJMn_j708kpZWxV3xhhM-KZ8zBzeRUXBcYnuezg41xN0k_TqLHthvHlzxif1VwD-oh3-jIk5e2iwWv6Kgu2D9bYW0VuMyU-TE_b2yqxeO3f"
            />
          </div>
          
          <div className="absolute top-10 left-10">
            <div className="text-[9px] font-bold tracking-[0.5em] text-emerald-600 uppercase mb-2">Authenticated Archive</div>
            <h1 className="text-3xl font-display italic text-primary">Vanguard <span class="font-light text-gray-400">Edition</span></h1>
            <div className="text-[9px] text-gray-400 font-mono mt-2 tracking-widest uppercase">ID: GS-8842-X0</div>
          </div>
          
          <div className="absolute bottom-10 right-10 flex items-center gap-4">
            <div className="text-right">
              <div className="text-[9px] text-gray-400 font-bold uppercase tracking-[0.2em] mb-1">Vault Status</div>
              <div className="text-lg font-bold text-primary">#042 <span className="text-xs font-normal text-gray-400">/ 500</span></div>
            </div>
            <div className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center bg-white shadow-sm">
              <Shield className="w-5 h-5 text-emerald-500" />
            </div>
          </div>
        </div>
        
        <div className="mt-10 flex items-center gap-5">
          <button className="flex items-center gap-3 px-8 py-3.5 bg-primary text-white rounded-full text-[10px] font-bold tracking-[0.2em] hover:bg-black transition-all shadow-lg">
            <Rotate3d className="w-4 h-4" />
            <span>EXPLORE 360°</span>
          </button>
          <button className="flex items-center gap-3 px-8 py-3.5 bg-white border border-gray-200 text-primary rounded-full text-[10px] font-bold tracking-[0.2em] hover:bg-gray-50 transition-all shadow-sm">
            <Maximize className="w-4 h-4" />
            <span>EXPAND VIEW</span>
          </button>
        </div>
      </section>
      
      {/* Right Sidebar */}
      <aside className="w-[360px] border-l border-gray-100 p-10 flex flex-col gap-10 z-10 bg-white/50">
        <div>
          <h2 className="text-[10px] font-bold tracking-[0.3em] text-gray-400 mb-8 uppercase">Meta Configuration</h2>
          <div className="bg-white/70 backdrop-blur-md border border-gray-100 rounded-2xl p-6 space-y-8 shadow-sm">
            <div>
              <label className="text-[9px] font-bold text-gray-400 tracking-[0.2em] uppercase mb-5 block">Environmental Mesh</label>
              <div className="grid grid-cols-2 gap-2">
                <button className="py-3 px-4 rounded-lg bg-primary text-white font-bold text-[9px] tracking-widest uppercase transition-colors">Studio</button>
                <button className="py-3 px-4 rounded-lg border border-gray-100 bg-white text-gray-400 font-bold text-[9px] tracking-widest uppercase hover:border-primary transition-colors">Parisian</button>
                <button className="py-3 px-4 rounded-lg border border-gray-100 bg-white text-gray-400 font-bold text-[9px] tracking-widest uppercase hover:border-primary transition-colors">Gallery</button>
                <button className="py-3 px-4 rounded-lg border border-gray-100 bg-white text-gray-400 font-bold text-[9px] tracking-widest uppercase hover:border-primary transition-colors">Digital</button>
              </div>
            </div>
            
            <div className="space-y-5">
              <div className="flex justify-between items-center">
                <label className="text-[9px] font-bold text-gray-400 tracking-[0.2em] uppercase">Reflection Depth</label>
                <span className="text-[10px] font-mono text-emerald-500 font-bold">85%</span>
              </div>
              <div className="w-full h-[3px] bg-gray-100 rounded-full relative">
                <div className="absolute left-0 top-0 h-full w-[85%] bg-emerald-500"></div>
                <div className="absolute left-[85%] top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full border-2 border-emerald-500 shadow-sm"></div>
              </div>
            </div>
            
            <div className="pt-2">
              <button className="w-full py-4 border border-gray-100 rounded-xl flex items-center justify-center gap-3 group hover:border-primary transition-all bg-white text-primary">
                <Download className="w-4 h-4" />
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Digital Asset (GLB)</span>
              </button>
            </div>
          </div>
        </div>
        
        <div>
          <h3 className="text-[10px] font-bold tracking-[0.3em] text-gray-400 mb-5 uppercase">Vault Inventory (4)</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-square bg-white border border-gray-100 rounded-xl flex items-center justify-center p-4 cursor-pointer hover:border-emerald-500 transition-all shadow-sm">
              <img alt="Inventory Item" className="w-full h-full object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrn2Vtv0_V6OeBgVyJntDci7qM5b_SaNaF_XTq4GslxhRRMyBw5qwcRtPQd5u8woBRmacmOqdt_ot6v3CR6jWQR8WR0vSVmvooA1Y1yi0YSwcmKZmiYhz84HzOMm-_2O6e4xl30Ij4QBP6TCv-3tIizCNKVV16dofSPiJMn_j708kpZWxV3xhhM-KZ8zBzeRUXBcYnuezg41xN0k_TqLHthvHlzxif1VwD-oh3-jIk5e2iwWv6Kgu2D9bYW0VuMyU-TE_b2yqxeO3f"/>
            </div>
            <div className="aspect-square bg-white border border-gray-100 rounded-xl flex items-center justify-center p-4 cursor-pointer hover:border-emerald-500 transition-all opacity-60 hover:opacity-100 shadow-sm">
              <img alt="Inventory Item" className="w-full h-full object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrn2Vtv0_V6OeBgVyJntDci7qM5b_SaNaF_XTq4GslxhRRMyBw5qwcRtPQd5u8woBRmacmOqdt_ot6v3CR6jWQR8WR0vSVmvooA1Y1yi0YSwcmKZmiYhz84HzOMm-_2O6e4xl30Ij4QBP6TCv-3tIizCNKVV16dofSPiJMn_j708kpZWxV3xhhM-KZ8zBzeRUXBcYnuezg41xN0k_TqLHthvHlzxif1VwD-oh3-jIk5e2iwWv6Kgu2D9bYW0VuMyU-TE_b2yqxeO3f"/>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
