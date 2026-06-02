import { useState } from 'react';
import { X, Check, ShoppingBag, ShieldCheck, RefreshCw, Truck } from 'lucide-react';
import { Product } from '../types';

interface ProductQuickViewProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string) => void;
}

export default function ProductQuickView({ product, onClose, onAddToCart }: ProductQuickViewProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [successAnimation, setSuccessAnimation] = useState(false);

  if (!product) return null;

  // Set default size once is fine, or let them pick
  const sizes = product.sizes;
  const initialSize = sizes[0] || 'M';
  const sizeToUse = selectedSize || initialSize;

  const handleAddWithNotice = () => {
    onAddToCart(product, sizeToUse);
    setSuccessAnimation(true);
    setTimeout(() => {
      setSuccessAnimation(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto font-sans">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-4xl bg-[#131313] dark:bg-[#131313] text-[#e5e2e1] light:bg-[#f5f5f5] light:text-[#131313] border border-outline-variant/30 rounded-[2px] overflow-hidden grid grid-cols-1 md:grid-cols-2 shadow-2xl animate-scaleUp">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/45 hover:bg-black text-white hover:text-[#e9c176] rounded-full transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side: Product Image & Badges */}
        <div className="relative bg-[#0e0e0e] flex items-center justify-center min-h-[350px] md:min-h-[500px]">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover grayscale brightness-90 max-h-[550px] transition-all hover:grayscale-0 duration-700"
          />
          {product.tag && (
            <div className="absolute top-6 left-6">
              <span className="bg-[#e9c176] text-black text-[10px] font-bold px-3 py-1 uppercase tracking-widest rounded-sm border border-black/10">
                {product.tag}
              </span>
            </div>
          )}
        </div>

        {/* Right Side: Detailed specs and size triggers */}
        <div className="p-8 md:p-10 flex flex-col justify-between space-y-6 overflow-y-auto max-h-[550px] md:max-h-[600px]">
          <div className="space-y-4">
            {/* Category / Collection */}
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#e9c176] bg-[#e9c176]/10 px-2.5 py-1 rounded-sm w-fit inline-block">
              WEMZ CATALOG // SERIES 01
            </span>

            {/* Name & price */}
            <div className="flex justify-between items-baseline gap-4">
              <h1 className="font-headline text-3xl uppercase tracking-wider font-extrabold">{product.name}</h1>
              <p className="font-headline text-2xl font-bold text-[#e9c176]">${product.price}</p>
            </div>

            <p className="text-xs text-[#cfc4c5] uppercase tracking-widest font-mono font-semibold">{product.color}</p>

            <div className="border-t border-outline-variant/20 pt-4">
              <p className="text-sm text-[#cfc4c5] font-light leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Size Selector */}
            {product.sizes.length > 0 && (
              <div className="space-y-3 pt-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold uppercase tracking-widest text-current">SELECT FIT SIZE</span>
                  <span className="text-[#988e90] uppercase tracking-wider cursor-pointer hover:text-white underline text-[10px]">SIZE GUIDE (specs)</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((sz) => (
                    <button 
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`h-11 px-6 text-xs font-bold uppercase border tracking-widest rounded-[2px] transition-all focus:outline-none ${
                        sizeToUse === sz 
                          ? 'border-[#e9c176] bg-[#e9c176] text-black shadow-lg shadow-[#e9c176]/10' 
                          : 'border-outline-variant/30 hover:border-white text-current bg-transparent'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Specifications Lists */}
            <div className="space-y-2 pt-2">
              <span className="block text-[10px] font-bold uppercase tracking-widest text-[#cfc4c5]">ENGINEERING DETAILS</span>
              <ul className="text-xs space-y-1.5 text-[#cfc4c5]">
                {product.specs.map((sp, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <span className="w-1 h-1 bg-[#e9c176] rounded-full" />
                    <span className="uppercase font-mono text-[11px] tracking-wider">{sp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-outline-variant/20">
            {/* Quick Guarantees bar */}
            <div className="grid grid-cols-3 gap-2 text-[10px] text-[#988e90] uppercase tracking-wider font-semibold">
              <div className="flex items-center space-x-1">
                <Truck className="w-3.5 h-3.5 text-[#e9c176] flex-shrink-0" />
                <span>Express dispatch</span>
              </div>
              <div className="flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#e9c176] flex-shrink-0" />
                <span>Original Fit</span>
              </div>
              <div className="flex items-center space-x-1">
                <RefreshCw className="w-3.5 h-3.5 text-[#e9c176] flex-shrink-0" />
                <span>Easy exchanges</span>
              </div>
            </div>

            {/* CTA add to Cart */}
            <button 
              onClick={handleAddWithNotice}
              disabled={successAnimation}
              className={`w-full py-4 text-xs font-headline font-bold uppercase tracking-[0.2em] transition-all duration-300 rounded-[2px] flex items-center justify-center space-x-2 ${
                successAnimation
                  ? 'bg-green-500 text-black shadow-lg shadow-green-500/20'
                  : 'bg-[#e2e2e2] dark:bg-primary-fixed dark:text-on-primary-fixed light:bg-black light:text-white hover:bg-white hover:text-black shadow-md'
              }`}
            >
              {successAnimation ? (
                <>
                  <Check className="w-4 h-4 animate-bounce" />
                  <span>STATEMENT ADDED PERFECTLY</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>ADD TO ARCHIVE CART</span>
                </>
              )}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
