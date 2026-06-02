import { useState } from 'react';
import { X, Search, ArrowRight, CornerDownRight } from 'lucide-react';
import { Product } from '../types';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onProductClick: (product: Product) => void;
}

export default function SearchOverlay({ isOpen, onClose, products, onProductClick }: SearchOverlayProps) {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  // Real-time filter matching names, colors, tags, or specs
  const matches = query.trim()
    ? products.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.color.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase()) ||
        p.specs.some(sp => sp.toLowerCase().includes(query.toLowerCase()))
      )
    : [];

  const handleRecommendClick = (term: string) => {
    setQuery(term);
  };

  const trendRecommendations = ['TEE', 'Velocity', 'JOGGER', 'PARKA', 'Black'];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans flex flex-col justify-start bg-black/95 backdrop-blur-md text-[#e5e2e1]">
      
      {/* Header bar */}
      <div className="px-6 md:px-20 h-24 flex justify-between items-center border-b border-white/15 animate-fadeIn">
        <div className="flex items-center space-x-3 w-full max-w-2xl">
          <Search className="w-5 h-5 text-[#e9c176] flex-shrink-0" />
          <input 
            type="text" 
            placeholder="TYPE ANY WORD IN WEMZ COLLECTION ARCHIVE..."
            value={query}
            autoFocus
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm md:text-base font-bold uppercase tracking-[0.15em] text-white focus:outline-none placeholder-zinc-500"
          />
        </div>
        
        <button 
          onClick={onClose}
          className="p-2 md:p-3 bg-neutral-900 border border-neutral-800 hover:text-[#e9c176] transition-colors rounded-full"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Results or Hot Topics Column */}
      <div className="flex-1 overflow-y-auto px-6 md:px-20 py-12 max-w-4xl w-full mx-auto space-y-10">
        
        {/* Hot Query recommendations */}
        <div className="space-y-3">
          <span className="block text-[10px] font-bold uppercase tracking-widest text-zinc-500">HOT SYSTEM SEARCH QUERIES</span>
          <div className="flex flex-wrap gap-2.5">
            {trendRecommendations.map((t) => (
              <button
                key={t}
                onClick={() => handleRecommendClick(t)}
                className="px-4 py-2 bg-neutral-900 hover:bg-white hover:text-black border border-neutral-800 text-xs font-bold uppercase tracking-widest transition-all rounded-[2px]"
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Real-time answers rendering */}
        <div className="space-y-4">
          <div className="flex justify-between border-b border-neutral-800 pb-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
              {query.trim() ? `ARCHIVE MATCHES (${matches.length})` : 'POPULAR RECENT PRODUCTS'}
            </span>
          </div>

          {query.trim() ? (
            matches.length === 0 ? (
              <div className="py-12 space-y-2">
                <p className="font-headline text-lg uppercase tracking-widest text-[#cfc4c5]">NO RECORDS MATCHED YOUR QUERY</p>
                <p className="text-xs text-zinc-500 uppercase tracking-widest">Double check spacing or type standard categories like Footwear, Tee, Jogger, etc.</p>
              </div>
            ) : (
              <div className="divide-y divide-neutral-900">
                {matches.map((prod) => (
                  <div 
                    key={prod.id}
                    onClick={() => {
                      onProductClick(prod);
                      onClose();
                    }}
                    className="group py-4 flex gap-6 items-center cursor-pointer hover:bg-neutral-950 px-4 transition-colors rounded-[2px]"
                  >
                    <img 
                      src={prod.image} 
                      alt={prod.name} 
                      className="w-12 h-16 object-cover grayscale group-hover:grayscale-0 transition-all rounded-sm bg-neutral-900" 
                    />
                    <div className="flex-1 flex justify-between items-center">
                      <div>
                        <h4 className="font-headline text-sm uppercase tracking-wider font-extrabold group-hover:text-[#e9c176] transition-colors">{prod.name}</h4>
                        <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-mono">{prod.category} // {prod.color}</p>
                      </div>
                      <div className="flex items-center space-x-2 text-xs font-bold text-[#e9c176]">
                        <span>${prod.price}</span>
                        <ArrowRight className="w-4 h-4 translate-x-1 group-hover:translate-x-2 transition-transform duration-300" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : (
            // Preloaded Showcase selection
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {products.slice(0, 4).map((prod) => (
                <div 
                  key={prod.id}
                  onClick={() => {
                    onProductClick(prod);
                    onClose();
                  }}
                  className="flex gap-4 p-4 bg-neutral-950 border border-neutral-900 hover:border-neutral-700 cursor-pointer rounded-[2px] transition-all"
                >
                  <img 
                    src={prod.image} 
                    alt={prod.name} 
                    className="w-16 h-20 object-cover grayscale rounded-sm bg-neutral-900" 
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-headline text-xs uppercase tracking-wider font-extrabold">{prod.name}</h4>
                      <p className="text-[9px] text-[#cfc4c5] uppercase tracking-wider">{prod.color}</p>
                    </div>
                    <span className="text-[10px] text-zinc-500 tracking-wider flex items-center space-x-1 uppercase">
                      <CornerDownRight className="w-3 h-3 text-[#e9c176]" />
                      <span>quick view details | ${prod.price}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
