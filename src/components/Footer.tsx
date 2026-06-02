import { Instagram, Youtube, Twitter, Globe, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onScrollTo: (sectionId: string) => void;
}

export default function Footer({ onScrollTo }: FooterProps) {
  const socialAnchors = [
    { icon: <Instagram className="w-4 h-4" />, label: 'Instagram', url: '#' },
    { icon: <Youtube className="w-4 h-4" />, label: 'YouTube', url: '#' },
    { icon: <Twitter className="w-4 h-4" />, label: 'X / Twitter', url: '#' }
  ];

  const exploreLinks = [
    { label: 'Shop All Pieces', target: 'shop-section' },
    { label: 'Visual Lookbook', target: 'lookbook-section' },
    { label: 'Community Grid', target: 'community-section' },
    { label: 'Back to Top Drop', target: 'top-section' }
  ];

  return (
    <footer className="bg-[#0c0c0c] text-[#988e90] border-t border-outline-variant/10 py-16 px-6 md:px-20 transition-all duration-300">
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 pb-16 border-b border-outline-variant/10">
        
        {/* Logo and store location statement (Span 4) */}
        <div className="md:col-span-4 space-y-4">
          <img 
            alt="WEMZ Brand" 
            className="h-8 w-auto object-contain brightness-100" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmL7Yvzs_Yko0cjzQ7B6ZrG8oexTGtDjh7P67BxB7CAWkC3HqnfCnY9IXs-RcvE4O_LsedrKnRaVK_psd38XRUg9hseWEEz3WrV1UHQerwR7s28o45Ybl-iP0-VTkpthEU2iUGrbZuVTPoPBriFPaCmCTttsbVgIAO8_VbrrrpA9oXOYEQyjkGWLKaQ_HByLPrywdkl2YRx3whvGlZ1iawwLaGZPoM78pDVEznd68lLbHpJk4WrSiFbIgbkzT17WUjbOUl2TvJowU" 
          />
          <p className="text-xs uppercase tracking-wider leading-relaxed">
            Studio 08b, Lower Brutalist Blvd, London, E2.<br />
            An aggressive minimalist streetwear brand statement lookbook and catalog.
          </p>
          <div className="flex items-center space-x-1.5 text-[11px] font-mono text-[#e9c176]">
            <Globe className="w-3.5 h-3.5" />
            <span>GLOBAL DISPATCH CO. - SECURE TRANSPORT</span>
          </div>
        </div>

        {/* Explore anchors (Span 3) */}
        <div className="md:col-span-3 space-y-4">
          <h5 className="font-headline text-xs font-bold uppercase tracking-[0.2em] text-[#e5e2e1]">NAVIGATION</h5>
          <ul className="text-xs uppercase tracking-widest space-y-2 font-bold select-none">
            {exploreLinks.map((lnk) => (
              <li key={lnk.label}>
                <button
                  onClick={() => onScrollTo(lnk.target)}
                  className="hover:text-white flex items-center gap-1 transition-colors hover:translate-x-1 duration-200"
                >
                  <span>{lnk.label}</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Custom open coordinates (Span 3) */}
        <div className="md:col-span-3 space-y-4">
          <h5 className="font-headline text-xs font-bold uppercase tracking-[0.2em] text-[#e5e2e1]">HOURS & ACCORDS</h5>
          <ul className="text-xs uppercase tracking-wider space-y-1">
            <li>Monday - Friday: 10:00 - 19:30</li>
            <li>Saturday Weekend: 11:30 - 18:00</li>
            <li>Sunday Rest: Closed</li>
          </ul>
          <p className="text-[10px] text-zinc-600">Dispatches occur daily within 12 hours of order registration.</p>
        </div>

        {/* Social anchors list (Span 2) */}
        <div className="md:col-span-2 space-y-4">
          <h5 className="font-headline text-xs font-bold uppercase tracking-[0.2em] text-[#e5e2e1]">CONNECT</h5>
          <ul className="text-xs uppercase tracking-wider space-y-2">
            {socialAnchors.map((soc) => (
              <li key={soc.label}>
                <a 
                  href={soc.url} 
                  className="hover:text-white flex items-center space-x-2 transition-colors"
                >
                  {soc.icon}
                  <span>{soc.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Under footer (Copyright notes) */}
      <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] uppercase tracking-widest font-semibold gap-4">
        <span>© {new Date().getFullYear()} WEMZ CO. ALL RIGHTS RESERVED.</span>
        <span>AUTHORITY THROUGH GEOMETRIC RESTRIENT</span>
      </div>

    </footer>
  );
}
