import { ArrowDown } from 'lucide-react';

interface HeroProps {
  onExploreClick: (id: string) => void;
}

export default function Hero({ onExploreClick }: HeroProps) {
  return (
    <header className="relative h-screen w-full flex items-center justify-start overflow-hidden pt-20">
      
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0">
        <img 
          alt="Hero Brand Statement" 
          className="w-full h-full object-cover grayscale brightness-50" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDszaqXexNIqTFgMM93v1dps0WJ_4LtZMDWmFyh6uoi-PZIyuPkMMsmN53V6aSmhW1njaneVO00FsuQjGwvbm6RTj0Z018SoldLXsh0_fP4NFYP1-Pc7RIj0bTrjuZMv_xhj6Ec6PJk5G4CmBz4_3iXqEAknC2CPcHD9bUorL7vnafKfHe5JGHbUbGBDsjTKeZUnGouBldjl350it1Z-MI223IGPNanfEB_I-uv3g7Sdmr8IJHeOTiyCx_1TkU68cTf9vCjAdIiRcc" 
        />
        {/* Soft overlay gradient */}
        <div className="absolute inset-0 bg-black/45 md:bg-black/40" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 px-6 md:px-20 w-full max-w-6xl space-y-6">
        
        {/* Established Badge */}
        <p className="font-sans text-[11px] font-bold uppercase tracking-[0.3em] text-[#e9c176] tracking-widest animate-fadeIn slide-in-from-bottom duration-500">
          ESTABLISHED 2024
        </p>

        {/* Display Typography */}
        <h1 className="font-headline text-5xl md:text-8xl leading-[0.95] tracking-tighter text-[#e5e2e1] uppercase font-bold max-w-5xl">
          WE DON'T FOLLOW <br /> TRENDS. <br />
          <span className="text-[#e2e2e2] dark:text-primary-fixed">WE MAKE STATEMENTS.</span>
        </h1>

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row gap-4 pt-6 max-w-md md:max-w-xl">
          <button 
            onClick={() => onExploreClick('shop-section')}
            className="bg-[#e2e2e2] dark:bg-primary-fixed dark:text-on-primary-fixed light:bg-black light:text-white hover:bg-white hover:text-black hover:scale-[1.02] transform transition-all duration-300 py-4 px-10 text-xs font-bold uppercase tracking-[0.25em] rounded-[2px] cursor-pointer"
          >
            Shop Collection
          </button>
          
          <button 
            onClick={() => onExploreClick('new-arrivals-section')}
            className="border-2 border-white/80 hover:border-white text-white hover:bg-white hover:text-black py-4 px-10 text-xs font-bold uppercase tracking-[0.25em] hover:scale-[1.02] transform transition-all duration-300 rounded-[2px] cursor-pointer"
          >
            Explore New Arrivals
          </button>
        </div>

        {/* Micro-Interaction Scroll Indicator */}
        <div 
          onClick={() => onExploreClick('shop-section')}
          className="absolute bottom-10 left-6 md:left-20 flex items-center space-x-3 text-xs uppercase text-[#cfc4c5]/80 hover:text-[#e9c176] tracking-[0.2em] transform transition-all cursor-pointer hover:translate-y-1"
        >
          <ArrowDown className="w-4 h-4 animate-bounce" />
          <span>SCROLL TO CATALOG</span>
        </div>

      </div>

    </header>
  );
}
