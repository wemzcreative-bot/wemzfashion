import { useState, MouseEvent } from 'react';
import { ShoppingBag, Eye, Heart, Search, SlidersHorizontal } from 'lucide-react';
import { Product } from '../types';

interface ProductsSectionProps {
  products: Product[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  onProductClick: (product: Product) => void;
  onQuickAdd: (product: Product, size: string) => void;
}

export default function ProductsSection({
  products,
  activeCategory,
  onCategoryChange,
  onProductClick,
  onQuickAdd
}: ProductsSectionProps) {
  // Local queries & sorts
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'default' | 'price-asc' | 'price-desc'>('default');
  const [showFilters, setShowFilters] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);

  // Categories list
  const categories = ['All', 'Apparel', 'Footwear', 'Accessories'];

  // Toggle favorite
  const toggleFavorite = (id: string, e: MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
    );
  };

  // Filter products based on active category & search query
  let filtered = products.filter(p => {
    const matchesCategory = activeCategory.toLowerCase() === 'all' || p.category.toLowerCase() === activeCategory.toLowerCase();
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.color.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Sort
  if (sortOrder === 'price-asc') {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (sortOrder === 'price-desc') {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  }

  return (
    <section id="shop-section" className="py-24 md:py-32 bg-[#131313] dark:bg-[#131313] light:bg-[#f5f5f5] transition-colors duration-300">
      
      {/* Upper header block */}
      <div className="px-6 md:px-20 mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div id="new-arrivals-section">
          <p className="font-sans text-xs font-bold uppercase tracking-[0.25em] text-[#e9c176] mb-3">
            CURRENTLY DROPPING
          </p>
          <h2 className="font-headline text-4xl md:text-7xl font-heavy leading-none uppercase">
            TRENDING NOW
          </h2>
        </div>

        {/* Filter / Sort control button */}
        <button 
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center space-x-2 border border-outline-variant/40 px-4 py-2.5 text-xs font-bold uppercase tracking-widest text-[#cfc4c5] hover:text-white hover:border-white transition-all rounded-[2px]"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>FILTER & SORT ({filtered.length})</span>
        </button>
      </div>

      {/* Interactive filter tray */}
      <div className="px-6 md:px-20 mb-12 space-y-6">
        <div className="flex flex-wrap items-center gap-3 md:gap-4 border-b border-outline-variant/10 pb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`px-5 py-2 text-xs font-bold uppercase tracking-widest transition-all rounded-sm focus:outline-none ${
                activeCategory.toLowerCase() === cat.toLowerCase()
                  ? 'bg-current text-[#131313] dark:text-black invert-0 shadow-md font-extrabold scale-105'
                  : 'bg-transparent text-[#cfc4c5] hover:text-white border border-outline-variant/30 hover:border-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {(showFilters || searchQuery) && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-[#1c1b1b] dark:bg-[#1c1b1b] light:bg-[#e0dede] p-6 border border-outline-variant/30 rounded-[2px] animate-scaleUp">
            
            {/* Search Input */}
            <div className="space-y-2">
              <span className="block text-[10px] font-bold uppercase tracking-widest text-[#988e90]">LIVE KEYWORD SEARCH</span>
              <div className="relative">
                <Search className="w-4 h-4 text-[#988e90] absolute left-3 top-3" />
                <input 
                  type="text" 
                  placeholder="e.g. Tee, Jogger, Suede..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border border-outline-variant/40 rounded-sm pl-10 pr-4 py-2 text-xs uppercase tracking-wider text-current placeholder-[#988e90] focus:outline-none focus:ring-1 focus:ring-[#e9c176]"
                />
              </div>
            </div>

            {/* Sort Dropdown */}
            <div className="space-y-2">
              <span className="block text-[10px] font-bold uppercase tracking-widest text-[#988e90]">SORT ARCHIVE PRICE</span>
              <select 
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as any)}
                className="w-full bg-[#131313] dark:bg-[#131313] light:bg-[#f5f5f5] text-current border border-outline-variant/40 rounded-sm px-3 py-2 text-xs uppercase tracking-widest focus:outline-none focus:ring-1 focus:ring-[#e9c176]"
              >
                <option value="default">Default Sort Order</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            {/* Reset buttons */}
            <div className="flex items-end justify-end">
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setSortOrder('default');
                  onCategoryChange('All');
                }}
                className="text-[10px] font-bold uppercase tracking-widest text-[#e9c176] hover:underline"
              >
                Reset All Active Filters
              </button>
            </div>

          </div>
        )}
      </div>

      {/* Catalog Rendered Grid */}
      {filtered.length === 0 ? (
        <div className="h-64 flex flex-col items-center justify-center text-center space-y-3">
          <p className="font-headline text-xl tracking-widest text-[#cfc4c5]">NO STATEMENT PIECES FOUND</p>
          <p className="text-xs text-[#988e90] uppercase tracking-wider">Try clearing filters or searching for our core jackets or sneakers.</p>
        </div>
      ) : (
        <div className="px-6 md:px-20 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-16">
          {filtered.map((prod) => {
            const hasTag = !!prod.tag;
            const isFav = favorites.includes(prod.id);

            return (
              <div 
                key={prod.id} 
                className="group flex flex-col justify-between cursor-pointer space-y-4"
                onClick={() => onProductClick(prod)}
              >
                
                {/* Visual card window */}
                <div className="relative overflow-hidden aspect-[3/4] bg-[#1c1b1b] rounded-[2px] transition-all">
                  
                  <img 
                    alt={prod.name} 
                    className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                    src={prod.image} 
                  />

                  {/* Dark transparent hovering shield */}
                  <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        // Default first size
                        onQuickAdd(prod, prod.sizes[0] || 'M');
                      }}
                      className="bg-[#e5e2e1] text-black hover:bg-[#e9c176] p-3 rounded-full shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-all duration-300"
                      title="Quick Add to Cart (Default Size)"
                    >
                      <ShoppingBag className="w-4 h-4" />
                    </button>
                    
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onProductClick(prod);
                      }}
                      className="bg-[#e5e2e1] text-black hover:bg-[#e9c176] p-3 rounded-full shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-all duration-300 delay-75"
                      title="Quick Specs View"
                    >
                      <Eye className="w-4 h-4" />
                    </button>

                    <button 
                      onClick={(e) => toggleFavorite(prod.id, e)}
                      className="bg-[#e5e2e1] text-black hover:bg-[#e9c176] p-3 rounded-full shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-all duration-300 delay-100"
                      title={isFav ? "Remove from wishlist" : "Add to wishlist"}
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-red-500 text-red-500' : 'text-black'}`} />
                    </button>
                  </div>

                  {/* Badges / tag */}
                  {prod.tag && (
                    <div className="absolute top-4 left-4 z-10 scale-95 md:scale-100">
                      {prod.tag === 'New Drop' ? (
                        <span className="bg-[#e9c176] text-black text-[9px] md:text-[10px] font-bold px-2.5 py-1 uppercase tracking-widest rounded-sm border border-black/10">
                          {prod.tag}
                        </span>
                      ) : (
                        <span className="bg-black text-[#e9c176] text-[9px] md:text-[10px] font-bold px-2.5 py-1 uppercase tracking-widest rounded-sm border border-[#e9c176]/50">
                          {prod.tag}
                        </span>
                      )}
                    </div>
                  )}

                </div>

                {/* Meta details text (under image aligned left according to system guides) */}
                <div className="space-y-1">
                  <div className="flex justify-between items-start gap-2">
                    <h5 className="font-sans text-xs md:text-sm font-bold uppercase tracking-wider text-current group-hover:text-[#e9c176] transition-colors leading-tight">
                      {prod.name}
                    </h5>
                    <p className="font-headline text-sm md:text-base font-bold text-[#e9c176]">${prod.price}</p>
                  </div>
                  <p className="text-[11px] text-[#cfc4c5] font-light uppercase tracking-widest">{prod.color}</p>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </section>
  );
}
