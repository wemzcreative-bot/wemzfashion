import { useState } from 'react';
import { ChevronLeft, ChevronRight, X, Play, Sliders } from 'lucide-react';
import { LOOKBOOK_IMAGES } from '../data';

export default function LookbookSection() {
  const [activeLookIndex, setActiveLookIndex] = useState<number | null>(null);

  const prevLook = () => {
    if (activeLookIndex === null) return;
    setActiveLookIndex(prev => (prev === 0 ? LOOKBOOK_IMAGES.length - 1 : (prev ?? 0) - 1));
  };

  const nextLook = () => {
    if (activeLookIndex === null) return;
    setActiveLookIndex(prev => (prev === LOOKBOOK_IMAGES.length - 1 ? 0 : (prev ?? 0) + 1));
  };

  return (
    <section id="lookbook-section" className="py-24 md:py-32 bg-[#131313] dark:bg-[#131313] light:bg-[#f5f5f5] transition-all duration-300">
      
      <div className="px-6 md:px-20 mb-16 space-y-3">
        <span className="text-[#e9c176] text-xs font-bold uppercase tracking-[0.25em]">WINTER ARCHIVE // SERIES 01</span>
        <h2 className="font-headline text-4xl md:text-7xl font-heavy uppercase leading-none">THE LOOKBOOK</h2>
        <p className="text-[#cfc4c5] text-sm font-light max-w-xl uppercase tracking-wider">A brutal study of structural isolation, tailored drapes, and nocturnal performance. Witness series 01 deployed.</p>
      </div>

      {/* Asymmetric Lookbook Grid */}
      <div className="px-6 md:px-20 grid grid-cols-1 md:grid-cols-4 gap-6">
        {LOOKBOOK_IMAGES.map((look, index) => (
          <div 
            key={look.id}
            onClick={() => setActiveLookIndex(index)}
            className={`group relative overflow-hidden bg-[#1c1b1b] rounded-[2px] cursor-pointer shadow-lg ${
              index === 0 ? 'md:col-span-2 md:row-span-2 h-[450px] md:h-[700px]' : 'h-[300px] md:h-[340px]'
            }`}
          >
            <img 
              src={look.image} 
              alt={look.title}
              className="w-full h-full object-cover grayscale brightness-90 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700"
            />
            {/* Soft gradient shield overlay */}
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-6" />

            <div className="absolute bottom-6 left-6 z-10">
              <span className="text-[9px] font-bold text-[#e9c176] uppercase tracking-[0.2em]">{look.location}</span>
              <h3 className="font-headline text-lg md:text-xl font-extrabold text-[#e5e2e1] uppercase tracking-wider group-hover:text-white transition-colors">{look.title}</h3>
            </div>

            {/* Hover view circle overlay */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
              <div className="bg-[#e9c176] text-black h-12 w-12 rounded-full flex items-center justify-center font-bold tracking-widest text-[9px] shadow-lg animate-pulse">
                VIEW
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="px-6 md:px-20 mt-12 flex justify-start">
        <button 
          onClick={() => setActiveLookIndex(0)}
          className="bg-transparent hover:bg-white hover:text-black hover:border-white border border-current text-xs font-bold uppercase tracking-[0.2em] px-8 py-3.5 transition-all rounded-[2px] cursor-pointer"
        >
          EXPLORE COMPREHENSIVE LOOKS
        </button>
      </div>

      {/* Cinematic Slide Viewer Modal */}
      {activeLookIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-10 font-sans">
          
          <button 
            onClick={() => setActiveLookIndex(null)}
            className="absolute top-6 right-6 z-10 p-2.5 bg-neutral-900 border border-neutral-800 text-white hover:text-[#e9c176] rounded-full transition-all hover:scale-105"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Nav Controls */}
          <button 
            onClick={prevLook}
            className="absolute left-4 md:left-10 z-10 p-3 bg-neutral-900/60 border border-neutral-800 text-white hover:text-[#e9c176] rounded-full transition-all"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button 
            onClick={nextLook}
            className="absolute right-4 md:right-10 z-10 p-3 bg-neutral-900/60 border border-neutral-800 text-white hover:text-[#e9c176] rounded-full transition-all"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Conceptual Cinematic Grid container */}
          <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center animate-scaleUp">
            
            {/* Landscape photo banner */}
            <div className="md:col-span-7 bg-neutral-950 flex items-center justify-center border border-neutral-800 rounded-[2px] overflow-hidden aspect-[4/5] md:aspect-[3/4] max-h-[80vh]">
              <img 
                src={LOOKBOOK_IMAGES[activeLookIndex].image} 
                alt={LOOKBOOK_IMAGES[activeLookIndex].title} 
                className="w-full h-full object-cover grayscale brightness-95"
              />
            </div>

            {/* Narrative text Column */}
            <div className="md:col-span-5 text-[#e5e2e1] space-y-6">
              <span className="text-[10px] font-bold text-[#e9c176] tracking-[0.3em] uppercase bg-[#e9c176]/10 px-3 py-1 rounded-sm w-fit inline-block">
                SERIES 01 // DEPLOYMENT
              </span>
              
              <div className="space-y-1">
                <h4 className="font-headline text-3xl md:text-5xl font-extrabold uppercase tracking-wide">
                  {LOOKBOOK_IMAGES[activeLookIndex].title}
                </h4>
                <p className="font-mono text-xs text-[#988e90] uppercase tracking-widest flex items-center space-x-1.5">
                  <span>METADATA //</span>
                  <span className="text-white">{LOOKBOOK_IMAGES[activeLookIndex].location}</span>
                </p>
              </div>

              <div className="border-t border-b border-neutral-800 py-6 space-y-4">
                <p className="text-sm text-[#cfc4c5] font-light leading-relaxed">
                  {LOOKBOOK_IMAGES[activeLookIndex].concept}
                </p>
                <div className="bg-[#1c1b1b] p-4 text-[11px] font-mono uppercase tracking-wider text-[#988e90] space-y-1 rounded-[2px]">
                  <p>COORDINATES: CL-00192 / LN</p>
                  <p>LENSES ACCORD: F/2.8 ISOLATION</p>
                  <p>SHUTTER EXPOSURE: NOCTURNAL URBAN SECURE</p>
                </div>
              </div>

              {/* Slider tracker dots */}
              <div className="flex space-x-2">
                {LOOKBOOK_IMAGES.map((_, dotIdx) => (
                  <button 
                    key={dotIdx}
                    onClick={() => setActiveLookIndex(dotIdx)}
                    className={`h-1.5 rounded-full transition-all ${
                      dotIdx === activeLookIndex ? 'w-8 bg-[#e9c176]' : 'w-2 bg-neutral-700 hover:bg-neutral-500'
                    }`}
                  />
                ))}
              </div>

            </div>

          </div>

        </div>
      )}

    </section>
  );
}
