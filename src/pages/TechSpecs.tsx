import React from 'react';
import { Layers, Wifi, Activity, ArrowUpRight } from 'lucide-react';

export function TechSpecs() {
  return (
    <div className="min-h-screen pt-20 bg-[#fcfcfb] flex flex-col">
      <main className="flex-1 flex overflow-hidden relative">
        {/* X-Ray View Area */}
        <div className="relative flex-1 flex items-center justify-center overflow-hidden bg-[#fcfcfb]" style={{backgroundImage: 'radial-gradient(circle, #16653408 1px, transparent 1px)', backgroundSize: '40px 40px'}}>
          <div className="absolute top-[40%] w-full h-px bg-gradient-to-r from-transparent via-[#4ade8044] to-transparent opacity-50"></div>
          
          <div className="relative z-10 w-3/4 h-3/4 flex items-center justify-center">
            <img 
              alt="Premium technical sneaker xray view" 
              className="max-w-full max-h-full object-contain mix-blend-multiply opacity-80" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvdWU8rZBGM0dvwOrPlrweUc-X61YMdrwvrLjtvYoYsPZtKY3a960d940UOEROnZD-4qnmAB8sBb0G7-SxoOtG8_VlUDxrvBQz5G0RzNQ85deh91CfvtBPzwN9-6RylUYpmX9xbdfbuvomWku5EJHlpncdLuzy9IjIxx9v9aYvqYc3rD0IZ78i1fwIWCW6QwNW8U2XZZu1gv68gObY0S5j90x1_t-4JMDM-PWJw1hy-t0QvXDRAN-y_iDAnW1hSa4j-xrJ7R1DfaWL"
            />
            
            {/* Hotspots */}
            <div className="absolute top-[20%] left-[15%] group cursor-default">
              <div className="flex items-start gap-4">
                <div className="bg-white/90 backdrop-blur-md p-4 border border-gray-200 shadow-sm rounded-sm group-hover:border-emerald-600 transition-all duration-300">
                  <p className="text-[9px] text-emerald-700 font-bold uppercase tracking-widest mb-1">Spec 01</p>
                  <p className="text-xs text-slate-900 font-bold mb-1">AEROMESH UPPER</p>
                  <p className="text-[10px] text-slate-500 w-36 leading-relaxed">Micro-perforated structural layer for maximum thermoregulation.</p>
                </div>
                <div className="h-px w-20 bg-slate-300 mt-6 relative after:absolute after:right-0 after:-top-1 after:size-2 after:bg-emerald-600 after:rounded-full"></div>
              </div>
            </div>
            
            <div className="absolute bottom-[25%] right-[10%] group cursor-default">
              <div className="flex items-start gap-4 flex-row-reverse">
                <div className="bg-white/90 backdrop-blur-md p-4 border border-gray-200 shadow-sm rounded-sm group-hover:border-emerald-600 transition-all duration-300 text-right">
                  <p className="text-[9px] text-emerald-700 font-bold uppercase tracking-widest mb-1">Spec 04</p>
                  <p className="text-xs text-slate-900 font-bold mb-1">KINETIC CHASSIS</p>
                  <p className="text-[10px] text-slate-500 w-36 leading-relaxed ml-auto">Internal carbon-fiber stabilizer for high-torque performance.</p>
                </div>
                <div className="h-px w-20 bg-slate-300 mt-6 relative after:absolute after:left-0 after:-top-1 after:size-2 after:bg-emerald-600 after:rounded-full"></div>
              </div>
            </div>
          </div>
          
          {/* Controls */}
          <div className="absolute bottom-10 left-10 flex flex-col gap-4">
            <div className="bg-white/90 border border-gray-200 p-6 rounded-sm shadow-xl backdrop-blur-md w-80">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-slate-900 text-[10px] font-black uppercase tracking-[0.2em]">View Settings</h3>
                  <p className="text-slate-400 text-[10px] uppercase font-bold tracking-tighter">Diagnostic Overlay v2.0</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input defaultChecked className="sr-only peer" type="checkbox"/>
                  <div className="w-11 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600"></div>
                </label>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center mb-1">
                  <label className="text-[9px] text-slate-500 font-bold uppercase flex items-center gap-2 tracking-widest">
                    <Activity className="w-3 h-3" />
                    Lumen Intensity
                  </label>
                  <span className="text-emerald-700 text-[10px] font-bold">78%</span>
                </div>
                <input className="w-full h-1 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-emerald-700" max="100" min="0" type="range" defaultValue="78"/>
                <div className="flex justify-between text-[8px] text-slate-300 font-bold uppercase pt-1">
                  <span>Min</span>
                  <span>Max</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="w-96 border-l border-gray-200 bg-white flex flex-col p-8 overflow-y-auto z-20">
          <div className="mb-10">
            <h4 className="text-emerald-700 text-[10px] font-bold uppercase tracking-[0.3em] mb-2">Technical Dossier</h4>
            <h2 className="text-3xl font-light text-slate-900 tracking-tight font-display">PHANTOM <span className="font-bold">VX-01</span></h2>
            <p className="text-slate-400 text-xs mt-4 leading-relaxed font-medium">An exploration of invisible engineering and minimalist silhouettes.</p>
          </div>
          
          <div className="flex-1 space-y-8">
            <section>
              <div className="flex items-center gap-3 mb-4">
                <span className="material-symbols-outlined text-slate-400 text-lg">science</span>
                <h5 class="text-xs font-bold text-slate-900 uppercase tracking-widest">Properties</h5>
              </div>
              <div className="grid grid-cols-2 gap-px bg-gray-100 border border-gray-100">
                <div className="bg-white p-4">
                  <p className="text-[9px] text-slate-400 uppercase font-bold mb-1">Mass</p>
                  <p className="text-xs text-slate-900 font-bold">284.00g</p>
                </div>
                <div className="bg-white p-4">
                  <p className="text-[9px] text-slate-400 uppercase font-bold mb-1">Eco-Rating</p>
                  <p className="text-xs text-slate-900 font-bold">Tier A+ (42%)</p>
                </div>
              </div>
            </section>
            
            <nav className="space-y-1">
              <button className="w-full flex items-center justify-between group p-3 hover:bg-gray-50 transition-colors border-l-2 border-transparent hover:border-emerald-600">
                <div className="flex items-center gap-4">
                  <Layers className="w-4 h-4 text-slate-300 group-hover:text-emerald-600" />
                  <span className="text-[11px] font-bold text-slate-600 uppercase tracking-widest">Core Architecture</span>
                </div>
                <ArrowUpRight className="w-3 h-3 text-slate-300" />
              </button>
              <button className="w-full flex items-center justify-between group p-3 hover:bg-gray-50 transition-colors border-l-2 border-transparent hover:border-emerald-600">
                <div className="flex items-center gap-4">
                  <Wifi className="w-4 h-4 text-slate-300 group-hover:text-emerald-600" />
                  <span className="text-[11px] font-bold text-slate-600 uppercase tracking-widest">Sensor Matrix</span>
                </div>
                <ArrowUpRight className="w-3 h-3 text-slate-300" />
              </button>
            </nav>
            
            <div className="mt-10 space-y-3">
              <button className="w-full bg-slate-900 text-white py-4 rounded-sm font-bold text-xs uppercase tracking-[0.2em] hover:bg-slate-800 transition-all shadow-lg">
                Inquire Availability
              </button>
              <button className="w-full border border-gray-200 text-slate-400 py-3 rounded-sm text-[10px] font-bold uppercase tracking-widest hover:border-slate-400 hover:text-slate-600 transition-all">
                Download Schematic
              </button>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
