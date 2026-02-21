import React, { useState, useEffect } from 'react';
import { ArrowRight, Shield, Lock } from 'lucide-react';

export function LiveDrop() {
  const [timeLeft, setTimeLeft] = useState({ days: 2, hours: 14, mins: 38, secs: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        if (prev.mins > 0) return { ...prev, mins: prev.mins - 1, secs: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, mins: 59, secs: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, mins: 59, secs: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#f5f5f7] flex flex-col items-center justify-center relative overflow-hidden pt-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_#ffffff_0%,_#f5f5f7_70%,_#ececec_100%)] z-0"></div>
      
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <span className="text-gray-400 font-bold tracking-[0.4em] text-[10px] uppercase mb-8 px-6 py-2 border border-black/5 rounded-full bg-white shadow-sm">
          Release Sequence Initiated
        </span>
        
        <h2 className="text-4xl md:text-5xl font-light tracking-tight text-primary mb-12 font-display">
          LIMITED DROP <span className="font-bold opacity-30">#082</span>
        </h2>

        <div className="flex gap-4 md:gap-16 items-baseline font-display mb-20">
          {[
            { val: timeLeft.days, label: 'Days' },
            { val: timeLeft.hours, label: 'Hours' },
            { val: timeLeft.mins, label: 'Mins' },
            { val: timeLeft.secs, label: 'Secs' }
          ].map((item, i) => (
            <React.Fragment key={item.label}>
              <div className="flex flex-col items-center">
                <span className="text-6xl md:text-[10rem] font-bold leading-none tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-black to-gray-600">
                  {String(item.val).padStart(2, '0')}
                </span>
                <span className="text-[10px] tracking-[0.5em] font-bold text-gray-400 uppercase mt-4">{item.label}</span>
              </div>
              {i < 3 && <span className="text-4xl md:text-8xl font-thin text-gray-200 leading-none self-start mt-4 md:mt-10">:</span>}
            </React.Fragment>
          ))}
        </div>

        <div className="flex flex-col items-center gap-10 max-w-md w-full">
          <p className="text-gray-500 text-[12px] tracking-[0.3em] uppercase text-center font-medium">
            Exclusive Tier Access: 500 Units
          </p>
          
          <button className="w-full group relative flex items-center justify-between px-10 py-6 bg-[#84ff6b] text-black font-bold rounded-full shadow-[0_8px_30px_rgba(132,255,107,0.3)] hover:-translate-y-1 transition-all duration-300">
            <span className="tracking-[0.2em] relative z-10 text-[13px]">REGISTER FOR ACCESS</span>
            <ArrowRight className="w-5 h-5 relative z-10" />
          </button>
          
          <div className="flex items-center gap-10 text-gray-400 text-[10px] font-bold tracking-widest uppercase">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Certified
            </div>
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4" />
              Secure
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Carousel Preview */}
      <div className="absolute bottom-0 w-full pb-12 z-20 hidden md:block">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-center text-[10px] font-bold tracking-[0.5em] text-gray-300 uppercase mb-12">FEATURED PREVIEW</h3>
          <div className="flex items-center justify-center gap-20 [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]">
             {[1, 2, 3].map((i) => (
               <div key={i} className={`relative group ${i === 2 ? 'w-72 h-56' : 'w-56 h-40 opacity-40 hover:opacity-100 transition-opacity'}`}>
                 <img 
                   src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrn2Vtv0_V6OeBgVyJntDci7qM5b_SaNaF_XTq4GslxhRRMyBw5qwcRtPQd5u8woBRmacmOqdt_ot6v3CR6jWQR8WR0vSVmvooA1Y1yi0YSwcmKZmiYhz84HzOMm-_2O6e4xl30Ij4QBP6TCv-3tIizCNKVV16dofSPiJMn_j708kpZWxV3xhhM-KZ8zBzeRUXBcYnuezg41xN0k_TqLHthvHlzxif1VwD-oh3-jIk5e2iwWv6Kgu2D9bYW0VuMyU-TE_b2yqxeO3f" 
                   alt="Sneaker Preview"
                   className={`w-full h-full object-contain filter ${i === 2 ? 'drop-shadow-2xl scale-110' : 'grayscale'}`}
                 />
               </div>
             ))}
          </div>
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="fixed bottom-0 w-full h-1 bg-gray-100 z-40">
        <div className="h-full bg-[#84ff6b] w-1/3 shadow-[0_0_10px_#84ff6b]"></div>
      </div>
    </div>
  );
}
