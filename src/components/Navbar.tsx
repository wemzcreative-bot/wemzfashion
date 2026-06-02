import { useState } from 'react';
import { Search, User, ShoppingBag, Menu, X, Sun, Moon } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  onProfileClick: () => void;
  onSearchClick: () => void;
  isLightTheme: boolean;
  onThemeToggle: () => void;
  onScrollTo: (sectionId: string) => void;
}

export default function Navbar({
  cartCount,
  onCartClick,
  onProfileClick,
  onSearchClick,
  isLightTheme,
  onThemeToggle,
  onScrollTo
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Shop', id: 'shop-section' },
    { label: 'Lookbook', id: 'lookbook-section' },
    { label: 'Community', id: 'community-section' },
    { label: 'New Arrivals', id: 'new-arrivals-section' }
  ];

  const handleNavClick = (id: string) => {
    onScrollTo(id);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 z-40 flex justify-between items-center w-full px-6 md:px-20 h-20 bg-[#131313]/90 dark:bg-[#131313]/90 light:bg-[#f5f5f5]/90 backdrop-blur-md border-b border-outline-variant/30 text-current transition-colors duration-300">
      
      {/* Brand Logo */}
      <div className="flex items-center cursor-pointer" onClick={() => handleNavClick('top-section')}>
        <img 
          alt="WEMZ Fashion Sense" 
          className="h-9 md:h-11 w-auto object-contain transition-all duration-300 dark:brightness-100 dark:invert-0 light:invert light:brightness-0" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmL7Yvzs_Yko0cjzQ7B6ZrG8oexTGtDjh7P67BxB7CAWkC3HqnfCnY9IXs-RcvE4O_LsedrKnRaVK_psd38XRUg9hseWEEz3WrV1UHQerwR7s28o45Ybl-iP0-VTkpthEU2iUGrbZuVTPoPBriFPaCmCTttsbVgIAO8_VbrrrpA9oXOYEQyjkGWLKaQ_HByLPrywdkl2YRx3whvGlZ1iawwLaGZPoM78pDVEznd68lLbHpJk4WrSiFbIgbkzT17WUjbOUl2TvJowU" 
        />
      </div>

      {/* Center Links - Desktop */}
      <div className="hidden md:flex items-center gap-8 lg:gap-10">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => handleNavClick(item.id)}
            className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#cfc4c5] hover:text-[#e9c176] transition-colors cursor-pointer relative py-1"
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Right Buttons Container */}
      <div className="flex items-center gap-3 md:gap-5">
        {/* Search */}
        <button 
          onClick={onSearchClick}
          className="p-1.5 hover:text-[#e9c176] transition-colors scale-95 hover:scale-105 active:scale-90"
          title="Search catalog"
        >
          <Search className="w-5 h-5 text-current" />
        </button>

        {/* Membership Account Profile */}
        <button 
          onClick={onProfileClick}
          className="p-1.5 hover:text-[#e9c176] transition-colors scale-95 hover:scale-105 active:scale-90"
          title="Membership profile"
        >
          <User className="w-5 h-5 text-current" />
        </button>

        {/* Live Cart status */}
        <button 
          onClick={onCartClick}
          className="relative px-2 py-1 flex items-center hover:text-[#e9c176] transition-all scale-95 hover:scale-105"
        >
          <ShoppingBag className="w-5 h-5 text-current mr-1" />
          <span className="font-sans text-xs font-bold uppercase tracking-wider text-current">
            Cart ({cartCount})
          </span>
        </button>

        {/* Theme Toggle Button */}
        <button 
          onClick={onThemeToggle}
          className="p-2 rounded-full hover:bg-neutral-800 dark:hover:bg-neutral-800 light:hover:bg-neutral-200 transition-colors focus:outline-none"
          title="Toggle mode"
        >
          {isLightTheme ? (
            <Moon className="w-4 h-4 text-black block" />
          ) : (
            <Sun className="w-4 h-4 text-[#e9c176] block" />
          )}
        </button>

        {/* Mobile Menu Toggle */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-1.5 hover:text-[#e9c176] transition-colors"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="absolute top-20 left-0 w-full bg-[#131313] dark:bg-[#131313] light:bg-[#f5f5f5] border-b border-outline-variant/30 flex flex-col p-6 space-y-4 md:hidden animate-fadeIn">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.id)}
              className="text-left font-sans text-xs font-bold uppercase tracking-widest text-[#cfc4c5] hover:text-[#e9c176] py-2 border-b border-outline-variant/10"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

    </nav>
  );
}
