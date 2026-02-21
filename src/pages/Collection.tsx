import React from 'react';
import { Link } from 'react-router-dom';

const PRODUCTS = [
  {
    id: 1,
    name: "OVERSYSTEM HOODIE",
    price: "$450.00",
    tag: "Premium Apparel",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDd7y8irTxYRFRIg5Gry2Eq-SKxe-8-7tXVhF_LaMZ88ZeT4PLKTsIe4WI2s25vOU8G60g84er8djI2qtvCfbLrsY9Q5mbVZENDi3tHl8cwf6lZwQDy4vbaZVsC9qB0Sa36YfsFj8WGWnYr0eAHs-lDy-aK9jzkjhr5b3soHOYU_2SFqZTl96a30uSFBWn3icfr7hnYsh7PhO0J-vj2OijfLPGzLRXASVmg18qJqYMNNV7i7eeC_8FdLrxNnVVxvqbQT4s23PsOBCdK",
    tagColor: "bg-white text-primary border border-black/5"
  },
  {
    id: 2,
    name: "NOIR ESSENCE",
    price: "$210.00",
    tag: "Exclusive",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC2skpaigKKCczgif8hUlbNN_em0o5d8_O9-4bt2khkgts9_U1oTVP0a5qUR_P4wa4bVApf1tQx_4lrUHBbY0YjZaGgInRgIviNKz2H0bLdLxazHEoX159F8aEoVcG47XvSjfflVlisMsCSjmENJdkDaBHVBWt78HLaUUTpKdY3GEeeEgn89tbOgpMQ4-MkN15HijPwU2jAcHFlgXBs2weeoYLbGWUaRjj-qCANPaPphSlqrRRHMQsbF0GjcZylUtSrwxrfD9OuQS6I",
    tagColor: "bg-blue-600 text-white"
  },
  {
    id: 3,
    name: "SONIC FRAME I",
    price: "$890.00",
    tag: "High Tech",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNBIKKm6PQytTd4aJmkCHdbCmm-QdPjf8UzMjsnDz1jX2SSJkzlMdkHJZRy9jUTyScHncD0wu87q8fLg-V93cUm-M5RJyoZvPGstocZShvxthbaianGcR2g8O8rSm1rAbAe20tUEeoNdqdyLy8Q5HolWjfmMVX8lq29d7okAn5bBP7slG-SzCWWhQmS4DISxdzLJ_Y9EwPf9vJc3m0N1cq3yyjT6THwxyen54Gkc6kZOQ2-GST1oeUlatcZLMrRkOfiuDl7R82r9bf",
    tagColor: "bg-white text-primary border border-black/5"
  },
  {
    id: 4,
    name: "AERO MONOLITH",
    price: "$620.00",
    tag: "Footwear",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBIdLlOB4ZVfoYBCQwUIRr07eb_IJyjgtuBXNSF12jVuf90z_ZhRUNBGbSsGIXIb10j3-aQPJBLMkpSaqtp-vNU9MWc2AlUmwC5jZ1VEK_8XPBZnJkTEJZMCfTUm0OGmxXiPiZ2wz1JGh-qIJyOfjDK1yF_KU_dL4W4q-He2JpbytUG8O39HsRWgbkvUd6dxEH6yVpkwXygny-OrNNoXDeZxVTHuZtfEi57cAbBjXbE3ahVSQLBvubzZN_FGcZnFQ4KOHYCcLFjJSZs",
    tagColor: "bg-white text-primary border border-black/5"
  },
  {
    id: 5,
    name: "VOLT RUNNER II",
    price: "$280.00",
    tag: "Performance",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAfHnr3vLJC2VSwrfWs7homAZv4yHlAGpRH1Qsnj_XnlyKxw-Ws37iaoG_rYfGjQjZlRY8ZSBEmAx-LIlzgOiXc3waP0woeElmzd4X_LWB68wL054H1V3xeTASDjE3rj6EZFg5b5xd-6YvP1-z6OiUv61MBm0FQuq45u2UO3cJWVksyQB8DrhAfLxTkVDcXpp8jEQCREXiw2H9NlilGSN8xCUH5lCkUYJRWg-9pNNJX2JYtx4guFUFy2EcHSl2Iq9Sv9PbQMj13LX3X",
    tagColor: "bg-white text-primary border border-black/5"
  },
  {
    id: 6,
    name: "NEON TRACE",
    price: "$195.00",
    tag: "Limited",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDUXG54GM-WvJrgqwj5wZto7nY8lc86toW7u_EnevSqzVWA6FRMYko01IaF37bJ63F7moD8SOyf1PH92CBYILRLl4yvw_OY5LWeDhop_lND7ZWNLf-KchVscFbyvMHURLiH9u0hiCBeBTC2ROGQbEP7gD7DNHLuyTPx7kOcGJLJWoqv-8zxH1i3Dw_k5kumetpjw3niBSVlToQSgQoTxs-EyjAuLmW_1RmUWw5G5CjBZwAAiOPYvkMJnZ3MAssBTPEqhqlbMRmabkNe",
    tagColor: "bg-white text-primary border border-black/5"
  }
];

export function Collection() {
  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="mb-20 text-center">
        <h2 className="text-6xl md:text-8xl font-bold tracking-tight text-primary leading-[0.9] uppercase font-display">
          Curated <br/>
          <span className="text-emerald-500 italic font-light">Lifestyle</span>
        </h2>
        <div className="mt-10 flex flex-col items-center">
          <p className="max-w-xl text-neutral-500 text-base leading-relaxed mb-8">
            A premium selection of high-end essentials, from performance tech to luxury fragrance. Redefining modern craftsmanship.
          </p>
          <button className="px-10 py-4 bg-primary text-white text-[10px] font-black tracking-[0.2em] hover:bg-neutral-800 transition-colors uppercase">
            Shop The Drop
          </button>
        </div>
      </div>

      <div className="flex justify-center gap-8 mb-16 border-b border-black/5 overflow-x-auto scrollbar-hide">
        {['Everything', 'Apparel', 'Fragrance', 'Technology', 'Footwear'].map((cat, i) => (
          <button 
            key={cat}
            className={`px-4 py-4 border-b-2 text-[10px] font-bold tracking-widest uppercase transition-all ${i === 0 ? 'border-primary text-primary' : 'border-transparent text-neutral-400 hover:text-primary hover:border-black/20'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {PRODUCTS.map((product) => (
          <Link to={`/product/${product.id}`} key={product.id} className="group block">
            <div className="relative aspect-[4/5] bg-white border border-black/5 overflow-hidden transition-all duration-500 hover:shadow-2xl">
              <div className="absolute inset-0 flex items-center justify-center p-12">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              
              <div className="absolute top-6 left-6 z-10">
                <span className={`px-3 py-1 text-[9px] font-black tracking-widest uppercase ${product.tagColor}`}>
                  {product.tag}
                </span>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-8 z-20 flex flex-col gap-4">
                <div className="flex justify-between items-end">
                  <div>
                    <h3 className="text-xl font-bold text-primary tracking-tight font-display">{product.name}</h3>
                    <p className="text-neutral-500 font-medium text-sm">{product.price}</p>
                  </div>
                </div>
                
                <div className="overflow-hidden h-0 group-hover:h-12 transition-all duration-300">
                  <button className="w-full bg-primary py-4 text-white font-black tracking-[0.2em] text-[10px] hover:bg-black/90 uppercase">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
      
      <div className="mt-32 relative py-24 px-12 bg-primary overflow-hidden flex flex-col items-center text-center">
        <div className="relative z-10">
          <p className="text-[10px] font-black tracking-[0.4em] text-white/60 uppercase mb-4">Maison Collection</p>
          <h2 className="text-5xl font-bold tracking-tight text-white mb-10 leading-none font-display">THE CRAFT OF <br/> MINIMALISM</h2>
          <button className="bg-white text-primary px-12 py-5 font-black tracking-[0.2em] text-[10px] hover:bg-neutral-200 transition-colors uppercase">View Editorial</button>
        </div>
        <div className="absolute inset-0 opacity-10 grayscale">
          <img alt="Abstract Pattern" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuChhNjdv-s2ggBG0mm7moj0FYVFWIpqBLOMd4ku2NXfPFJpMrwrsedVSboaXh8GkRwDtBgB3tfrw1_4eSHFx6m0I-aany7Xzz454zyVO5kbaFDk_Sgm5h4XTy-Vqwza14KP2lPDi8qh2sZnZuOj-DWdgzw3K6GUOHG4r9F-x0klvbeNekXZbS01nV_v_ryQ4AYM1MLUMe1GFfLPDMfRer_2UnAgu8fIixCFFFldATA94bg_y5xBZjPbO_vgwGk0-4nIZH5TVVe5K1kR"/>
        </div>
      </div>
    </div>
  );
}
