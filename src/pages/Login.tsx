import React from 'react';
import { Diamond, Shield, Fingerprint, ArrowRight } from 'lucide-react';

export function Login() {
  return (
    <div className="flex min-h-screen pt-20 bg-white">
      {/* Left Form Section */}
      <section className="w-full md:w-[45%] flex flex-col justify-center px-10 lg:px-24 xl:px-32 z-10 bg-white border-r border-gray-100">
        <div className="max-w-md w-full">
          <div className="mb-12">
            <div className="text-[10px] font-bold tracking-[0.4em] text-emerald-500 uppercase mb-4">Secured Access</div>
            <h1 className="text-5xl font-display italic mb-4 leading-tight">Welcome to the<br/><span className="font-light text-primary not-italic">Digital Locker</span></h1>
            <p className="text-sm text-neutral-500 font-medium tracking-wide">Enter your credentials to access your curated portfolio and exclusive drops.</p>
          </div>
          
          <form className="space-y-10">
            <div className="space-y-6">
              <div className="relative group">
                <label className="text-[9px] font-bold text-neutral-400 tracking-[0.2em] uppercase block mb-1">Email Address</label>
                <input 
                  className="w-full bg-white border-none py-4 px-0 text-sm font-medium tracking-tight border-b border-gray-200 focus:ring-0 focus:border-emerald-500 transition-all duration-300 placeholder:text-gray-300" 
                  placeholder="collector@gemstore.io" 
                  type="email"
                />
              </div>
              <div className="relative group">
                <div className="flex justify-between items-end mb-1">
                  <label className="text-[9px] font-bold text-neutral-400 tracking-[0.2em] uppercase">Password</label>
                  <a className="text-[9px] font-bold text-neutral-400 tracking-[0.2em] uppercase hover:text-primary transition-colors" href="#">Forgot?</a>
                </div>
                <input 
                  className="w-full bg-white border-none py-4 px-0 text-sm font-medium tracking-tight border-b border-gray-200 focus:ring-0 focus:border-emerald-500 transition-all duration-300 placeholder:text-gray-300" 
                  placeholder="••••••••••••" 
                  type="password"
                />
              </div>
            </div>
            
            <div className="space-y-4 pt-4">
              <button className="w-full py-4 bg-emerald-500 text-white text-[11px] font-bold tracking-[0.3em] uppercase hover:bg-emerald-600 transition-all flex items-center justify-center gap-2 group">
                <span>Authenticate</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full py-4 border border-gray-200 text-primary text-[11px] font-bold tracking-[0.3em] uppercase hover:bg-gray-50 transition-all">
                Request Membership
              </button>
            </div>
          </form>
          
          <div className="mt-16 pt-8 border-t border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
              <span className="text-[9px] font-bold text-neutral-400 tracking-[0.1em] uppercase">Nodes Active: Global</span>
            </div>
            <div className="flex items-center gap-4 text-neutral-400">
              <Shield className="w-4 h-4" />
              <Fingerprint className="w-4 h-4" />
            </div>
          </div>
        </div>
      </section>
      
      {/* Right Visual Section */}
      <section className="hidden md:flex flex-1 relative overflow-hidden items-center justify-center p-20 bg-gray-50">
        <div className="absolute top-1/4 -left-20 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-gray-200/50 rounded-full blur-3xl"></div>
        
        <div className="relative z-10 w-full max-w-2xl h-full flex flex-col items-center justify-center">
          <div className="relative group">
            <div className="absolute -inset-10 bg-white/30 backdrop-blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <img 
              alt="Vanguard Edition Sneaker" 
              className="relative z-10 w-full h-auto object-contain drop-shadow-2xl" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrn2Vtv0_V6OeBgVyJntDci7qM5b_SaNaF_XTq4GslxhRRMyBw5qwcRtPQd5u8woBRmacmOqdt_ot6v3CR6jWQR8WR0vSVmvooA1Y1yi0YSwcmKZmiYhz84HzOMm-_2O6e4xl30Ij4QBP6TCv-3tIizCNKVV16dofSPiJMn_j708kpZWxV3xhhM-KZ8zBzeRUXBcYnuezg41xN0k_TqLHthvHlzxif1VwD-oh3-jIk5e2iwWv6Kgu2D9bYW0VuMyU-TE_b2yqxeO3f"
            />
            <img 
              alt="" 
              className="w-full h-auto object-contain opacity-[0.05] blur-md scale-y-[-0.6] absolute -bottom-1/2 left-0 pointer-events-none" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrn2Vtv0_V6OeBgVyJntDci7qM5b_SaNaF_XTq4GslxhRRMyBw5qwcRtPQd5u8woBRmacmOqdt_ot6v3CR6jWQR8WR0vSVmvooA1Y1yi0YSwcmKZmiYhz84HzOMm-_2O6e4xl30Ij4QBP6TCv-3tIizCNKVV16dofSPiJMn_j708kpZWxV3xhhM-KZ8zBzeRUXBcYnuezg41xN0k_TqLHthvHlzxif1VwD-oh3-jIk5e2iwWv6Kgu2D9bYW0VuMyU-TE_b2yqxeO3f"
            />
            
            <div className="absolute -right-8 top-1/4 bg-white/40 backdrop-blur-md px-4 py-2 rounded-lg border border-white/50 shadow-sm">
              <div className="text-[8px] font-bold text-emerald-600 tracking-widest uppercase mb-1">Status</div>
              <div className="text-[10px] font-bold text-primary">LIMITED RELEASE</div>
            </div>
            
            <div className="absolute -left-12 bottom-1/3 bg-white/40 backdrop-blur-md px-4 py-2 rounded-lg border border-white/50 shadow-sm">
              <div className="text-[8px] font-bold text-neutral-500 tracking-widest uppercase mb-1">Material</div>
              <div className="text-[10px] font-bold text-primary">LIQUID CHROME</div>
            </div>
          </div>
          
          <div className="absolute bottom-10 left-0 w-full text-center">
            <div className="text-[10px] font-bold tracking-[0.5em] text-neutral-400 uppercase mb-2">Vanguard Edition</div>
            <div className="text-xs font-mono tracking-[0.3em] text-neutral-300">COLLECTION_ID: 0x4882-VANGUARD</div>
          </div>
        </div>
        
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{backgroundImage: 'radial-gradient(#000 0.5px, transparent 0.5px)', backgroundSize: '30px 30px'}}></div>
      </section>
    </div>
  );
}
