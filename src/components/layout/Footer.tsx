import React from 'react';
import { Diamond } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-black/5 py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-8">
            <Diamond className="w-6 h-6 text-black" strokeWidth={1.5} />
            <h1 className="text-xl font-bold tracking-[0.2em] font-display">GEMSTORE</h1>
          </div>
          <p className="text-neutral-500 max-w-sm leading-relaxed text-sm">
            Established in 2024, Gemstore is a platform for the discerning individual. We bridge the gap between functional performance and high-end luxury aesthetics.
          </p>
        </div>
        
        <div>
          <h4 className="font-bold mb-6 uppercase text-[10px] tracking-widest">Navigation</h4>
          <ul className="flex flex-col gap-3 text-xs text-neutral-500 font-bold uppercase tracking-wider">
            <li><a href="#" className="hover:text-black transition-colors">Collections</a></li>
            <li><a href="#" className="hover:text-black transition-colors">Archive</a></li>
            <li><a href="#" className="hover:text-black transition-colors">About</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold mb-6 uppercase text-[10px] tracking-widest">Connect</h4>
          <ul className="flex flex-col gap-3 text-xs text-neutral-500 font-bold uppercase tracking-wider">
            <li><a href="#" className="hover:text-black transition-colors">Instagram</a></li>
            <li><a href="#" className="hover:text-black transition-colors">Newsletter</a></li>
            <li><a href="#" className="hover:text-black transition-colors">Contact</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-black/5 flex flex-col sm:flex-row justify-between text-[10px] text-neutral-400 font-bold uppercase tracking-[0.2em]">
        <p>© 2024 GEMSTORE. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-12 mt-4 sm:mt-0">
          <a href="#" className="hover:text-black transition-colors">Privacy</a>
          <a href="#" className="hover:text-black transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
}
