import { useState } from 'react';
import { X, Award, Shield, Eye } from 'lucide-react';

export default function BrandStory() {
  const [manifestoOpen, setManifestoOpen] = useState(false);

  return (
    <section className="bg-[#131313] dark:bg-[#131313] light:bg-[#f5f5f5] py-24 md:py-32 relative overflow-hidden transition-all duration-300">
      
      {/* Decorative Brand Logo Watermark */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/4 opacity-[0.02] select-none pointer-events-none transition-all">
        <img 
          alt="Logo Watermark" 
          className="w-full h-auto grayscale dark:invert-0 light:invert" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmL7Yvzs_Yko0cjzQ7B6ZrG8oexTGtDjh7P67BxB7CAWkC3HqnfCnY9IXs-RcvE4O_LsedrKnRaVK_psd38XRUg9hseWEEz3WrV1UHQerwR7s28o45Ybl-iP0-VTkpthEU2iUGrbZuVTPoPBriFPaCmCTttsbVgIAO8_VbrrrpA9oXOYEQyjkGWLKaQ_HByLPrywdkl2YRx3whvGlZ1iawwLaGZPoM78pDVEznd68lLbHpJk4WrSiFbIgbkzT17WUjbOUl2TvJowU" 
        />
      </div>

      <div className="px-6 md:px-20 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center relative z-10">
        
        {/* Left narrative content */}
        <div className="space-y-6">
          <p className="font-sans text-xs font-bold uppercase tracking-[0.3em] text-[#e9c176]">
            OUR PHILOSOPHY
          </p>
          <h2 className="font-headline text-4xl md:text-7xl leading-tight uppercase font-heavy">
            MORE THAN FASHION. <br />
            <span className="text-[#cfc4c5]">IT'S A STATEMENT.</span>
          </h2>
          <p className="font-sans text-sm md:text-base text-[#cfc4c5] max-w-lg leading-relaxed font-light">
            WEMZ Fashion Sense was born in the intersection of urban chaos and architectural precision. 
            We create for the individuals who navigate the city like a runway, those who value substance over spectacle. 
            Every stitch is a commitment to longevity; every silhouette is an exercise in restraint.
          </p>
          
          <button 
            onClick={() => setManifestoOpen(true)}
            className="inline-block border-b-2 border-[#e9c176] pb-2 font-sans text-xs font-bold uppercase tracking-[0.25em] text-[#e5e2e1] hover:text-[#e9c176] transition-colors cursor-pointer mt-4"
          >
            Read the Manifesto
          </button>
        </div>

        {/* Right lifestyle graphic */}
        <div className="relative">
          <img 
            alt="Lifestyle Portrait" 
            className="w-full h-[450px] md:h-[600px] object-cover grayscale brightness-90 rounded-[2px]" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6HJBkvMgOd8b3tAzquKLuf7LocLIWn5mKjs_4R6f7AmqQu0XgVvviIKV1lU-SKm8U-lHpRWfEoenJkDLZGrss1WSOsXsoqK5YQ6uRjxKbYxTZyOpsJTNYx8uxCMavtJkqJsgZ3ewOSlTQMUrwOov297r-6ueYOtTLmip1yqsjk7fLXyS8GSBJnsDVa_rHpggSMwlXC0-030mHbf9AVXPuqt6CWi4Fc__9EoaQ9XmnxlEt97wlIpKl1HtkNiuUhxmuAG-UwUs3dQM" 
          />
          {/* Accent sticker absolute box */}
          <div className="absolute -bottom-6 -left-6 bg-[#131313] dark:bg-[#131313] light:bg-[#f5f5f5] p-8 hidden lg:block border border-outline-variant/30 text-current rounded-[2px] shadow-xl">
            <p className="font-headline text-2xl italic tracking-tight uppercase leading-[1.1] font-bold text-current">
              &ldquo;Authority through <br />
              <span className="text-[#e9c176]">minimalism.&rdquo;</span>
            </p>
          </div>
        </div>

      </div>

      {/* Interactive Manifesto modal overlay */}
      {manifestoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setManifestoOpen(false)} />
          
          <div className="relative max-w-xl w-full bg-[#131313] dark:bg-[#131313] light:bg-[#f5f5f5] border border-outline-variant/30 p-8 rounded-[2px] space-y-6 text-current shadow-2xl animate-scaleUp">
            
            {/* Header */}
            <div className="flex justify-between items-center border-b border-outline-variant/20 pb-4">
              <h3 className="font-headline text-2xl uppercase tracking-wider font-extrabold text-[#e9c176]">
                WEMZ CORE MANIFESTO
              </h3>
              <button 
                onClick={() => setManifestoOpen(false)}
                className="p-1 hover:bg-white/10 dark:hover:bg-white/10 light:hover:bg-black/5 rounded text-current transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tenets list */}
            <div className="space-y-5 py-2">
              <div className="flex gap-4">
                <div className="h-10 w-10 flex-shrink-0 bg-[#e9c176]/10 text-[#e9c176] rounded-[2px] flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-headline text-base uppercase font-extrabold tracking-wider">1. LONGEVITY OVER SPECULATIVE HYPING</h4>
                  <p className="text-xs text-[#cfc4c5] mt-1 leading-relaxed">
                    We categorically refuse the temporary loop of disposable trends. Fast fashion erodes individuality. Every garment we build is structured to withstand years of active deployment.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="h-10 w-10 flex-shrink-0 bg-[#e9c176]/10 text-[#e9c176] rounded-[2px] flex items-center justify-center">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-headline text-base uppercase font-extrabold tracking-wider">2. ARCHITECTURAL RATIOS & SCALE</h4>
                  <p className="text-xs text-[#cfc4c5] mt-1 leading-relaxed">
                     street garments should mimic geometric monoliths. We focus deeply on the vertical fall, organic shoulder drops, and massive, thick weights that anchor the fabric securely on your form.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="h-10 w-10 flex-shrink-0 bg-[#e9c176]/10 text-[#e9c176] rounded-[2px] flex items-center justify-center">
                  <Eye className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-headline text-base uppercase font-extrabold tracking-wider">3. MUTED TONAL RESTRAINT</h4>
                  <p className="text-xs text-[#cfc4c5] mt-1 leading-relaxed">
                    True power does not scream in obnoxious prints. Tonal, monochromatic shades allow the high-fidelity textures of Japanese Denim, raw Canvas, and heavy Fleece to manifest their premium quality natively.
                  </p>
                </div>
              </div>
            </div>

            {/* Footer button */}
            <div className="border-t border-outline-variant/10 pt-4 flex justify-end">
              <button 
                onClick={() => setManifestoOpen(false)}
                className="bg-[#e9c176] hover:bg-white text-black text-xs font-bold uppercase tracking-widest px-6 py-3 transition-colors rounded-[2px]"
              >
                I COMMIT TO THE MOVEMENT
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
