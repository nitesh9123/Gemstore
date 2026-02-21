import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Diamond, ShoppingBag, Search, User, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();
  const isDark = location.pathname === '/login';

  return (
    <nav className={cn(
      "fixed top-0 w-full z-50 border-b transition-colors duration-300",
      isDark ? "bg-white/5 border-white/10 text-white" : "bg-white/80 backdrop-blur-md border-black/5 text-primary"
    )}>
      <div className="max-w-[1600px] mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
        <div className="flex items-center gap-16">
          <Link to="/" className="flex items-center gap-2 group cursor-pointer">
            <Diamond className={cn("w-6 h-6", isDark ? "text-emerald-400" : "text-black")} strokeWidth={1.5} />
            <span className="text-xl font-bold tracking-[0.2em] font-display">GEMSTORE</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8 text-[11px] font-bold tracking-[0.2em] uppercase">
            <Link to="/collection" className="hover:opacity-60 transition-opacity">Collection</Link>
            <Link to="/innovations" className="hover:opacity-60 transition-opacity">Innovations</Link>
            <Link to="/sustainability" className="hover:opacity-60 transition-opacity">Sustainability</Link>
            <Link to="/locker" className="hover:opacity-60 transition-opacity">Digital Locker</Link>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden lg:flex items-center border-b border-current px-1 py-1 opacity-50 hover:opacity-100 transition-opacity">
            <Search className="w-4 h-4 mr-2" />
            <input 
              className="bg-transparent border-none focus:outline-none text-xs w-32 placeholder:text-current uppercase tracking-widest" 
              placeholder="SEARCH" 
              type="text"
            />
          </div>
          
          <div className="flex items-center gap-6">
            <Link to="/login" className="hidden sm:block text-[11px] font-bold uppercase tracking-widest hover:opacity-60 transition-opacity">
              Account
            </Link>
            <button className="relative group">
              <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
              <span className="absolute -top-1 -right-1 text-[8px] bg-black text-white w-3.5 h-3.5 rounded-full flex items-center justify-center">2</span>
            </button>
            <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-black/5 p-6 flex flex-col gap-6 text-sm font-bold tracking-widest uppercase">
          <Link to="/collection" onClick={() => setIsOpen(false)}>Collection</Link>
          <Link to="/innovations" onClick={() => setIsOpen(false)}>Innovations</Link>
          <Link to="/sustainability" onClick={() => setIsOpen(false)}>Sustainability</Link>
          <Link to="/locker" onClick={() => setIsOpen(false)}>Digital Locker</Link>
          <Link to="/login" onClick={() => setIsOpen(false)}>Account</Link>
        </div>
      )}
    </nav>
  );
}
