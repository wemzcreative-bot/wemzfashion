import { useState, useEffect } from 'react';
import { INITIAL_PRODUCTS, INITIAL_UGC } from './data';
import { Product, CartItem, UGCPost, Order } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedCollections from './components/FeaturedCollections';
import BrandStory from './components/BrandStory';
import FeatureBlocks from './components/FeatureBlocks';
import ProductsSection from './components/ProductsSection';
import LookbookSection from './components/LookbookSection';
import CommunitySection from './components/CommunitySection';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ProductQuickView from './components/ProductQuickView';
import ProfileDrawer from './components/ProfileDrawer';
import SearchOverlay from './components/SearchOverlay';
import { Check, Receipt, Truck, Box, ShieldCheck, Heart } from 'lucide-react';

export default function App() {
  const [isLightTheme, setIsLightTheme] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [ugcPosts, setUgcPosts] = useState<UGCPost[]>(INITIAL_UGC);
  const [orders, setOrders] = useState<Order[]>([]);

  // Modals & Panels visibility
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');

  // Completed purchase popup receipt
  const [completedOrder, setCompletedOrder] = useState<{
    id: string;
    fullName: string;
    address: string;
    total: number;
    itemsCount: number;
  } | null>(null);

  // Synchronize body styles when light / dark is updated
  useEffect(() => {
    const root = document.documentElement;
    if (isLightTheme) {
      root.classList.add('light'); // custom theme config matches CSS variables
      root.classList.remove('dark');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }
  }, [isLightTheme]);

  // Handle Cart updates
  const handleAddToCart = (product: Product, selectedSize: string) => {
    const cartItemId = `${product.id}-${selectedSize}`;
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.id === cartItemId);
      if (existing) {
        return prevItems.map((item) =>
          item.id === cartItemId ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevItems, { id: cartItemId, product, quantity: 1, selectedSize }];
      }
    });
  };

  const handleUpdateQuantity = (id: string, q: number) => {
    if (q <= 0) {
      handleRemoveFromCart(id);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: q } : item))
    );
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Quick Purchase success handler
  const handleCheckoutSuccess = (
    orderId: string,
    details: { fullName: string; address: string; total: number }
  ) => {
    const newOrder: Order = {
      id: orderId,
      items: [...cartItems],
      subtotal: cartItems.reduce((acc, i) => acc + i.product.price * i.quantity, 0),
      discount: 0, // already integrated in total calculations
      total: details.total,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      fullName: details.fullName,
      email: details.fullName.toLowerCase().replace(/\s+/g, '') + '@wemz.com',
      address: details.address
    };

    setOrders((prev) => [newOrder, ...prev]);
    
    // Open completed receipt popup
    setCompletedOrder({
      id: orderId,
      fullName: details.fullName,
      address: details.address,
      total: details.total,
      itemsCount: cartItems.reduce((acc, i) => acc + i.quantity, 0)
    });

    setCartItems([]); // clear cart
    setIsCartOpen(false);
  };

  // Like a UGC post
  const handleLikePost = (postId: string) => {
    setUgcPosts((prev) =>
      prev.map((post) =>
        post.id === postId ? { ...post, likes: post.likes + 1 } : post
      )
    );
  };

  // Upload an user fit
  const handleAddUGCPost = (newPost: UGCPost) => {
    setUgcPosts((prev) => [newPost, ...prev]);
  };

  // Navigation Smooth Scroll helper
  const handleScrollTo = (sectionId: string) => {
    const elem = document.getElementById(sectionId);
    if (sectionId === 'top-section') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (elem) {
      elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div id="top-section" className="min-h-screen bg-[#131313] text-[#e5e2e1] overflow-x-hidden transition-colors duration-300 dark:bg-[#131313] dark:text-[#e5e2e1] light:bg-[#f5f5f5] light:text-[#131313]">
      
      {/* Navigation Layer */}
      <Navbar 
        cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
        onProfileClick={() => setIsProfileOpen(true)}
        onSearchClick={() => setIsSearchOpen(true)}
        isLightTheme={isLightTheme}
        onThemeToggle={() => setIsLightTheme(!isLightTheme)}
        onScrollTo={handleScrollTo}
      />

      {/* Hero Banner Area */}
      <Hero onExploreClick={handleScrollTo} />

      {/* Bento Categorization Section */}
      <FeaturedCollections 
        onCategorySelected={(cat) => {
          setActiveCategory(cat);
          handleScrollTo('shop-section');
        }} 
      />

      {/* Brand Ethos & Story */}
      <BrandStory />

      {/* Brutalist Quality Features Grid */}
      <FeatureBlocks />

      {/* Active Interactive Product Catalog */}
      <ProductsSection 
        products={INITIAL_PRODUCTS}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        onProductClick={setSelectedProduct}
        onQuickAdd={handleAddToCart}
      />

      {/* Cinematic Lookbook Carousel Slider */}
      <LookbookSection />

      {/* Bold Community UGC Board */}
      <CommunitySection 
        posts={ugcPosts}
        onAddPost={handleAddUGCPost}
        onLikePost={handleLikePost}
      />

      {/* VIP Philosophy Newsletter */}
      <Newsletter />

      {/* Layout Footer and Store Details */}
      <Footer onScrollTo={handleScrollTo} />

      {/* Left/Right Sidebar Drawer Systems */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        updateQuantity={handleUpdateQuantity}
        removeFromCart={handleRemoveFromCart}
        onCheckoutSuccess={handleCheckoutSuccess}
      />

      <ProfileDrawer 
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        orders={orders}
      />

      <SearchOverlay 
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={INITIAL_PRODUCTS}
        onProductClick={setSelectedProduct}
      />

      {/* Product Quick-View details panel */}
      {selectedProduct && (
        <ProductQuickView 
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Dynamic Receipt Completion Popup Block */}
      {completedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/85 backdrop-blur-md" onClick={() => setCompletedOrder(null)} />
          
          <div className="relative max-w-md w-full bg-[#1c1b1b] dark:bg-[#1c1b1b] light:bg-neutral-100 border border-outline-variant/30 text-[#e5e2e1] light:text-black p-8 rounded-[2px] shadow-2xl animate-scaleUp text-center space-y-6">
            
            <div className="mx-auto h-16 w-16 bg-green-500/10 text-green-400 border border-green-500/20 rounded-full flex items-center justify-center">
              <Check className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="font-headline text-2xl uppercase tracking-wider font-extrabold text-white light:text-black">
                COMMITMENT COMPLETED
              </h3>
              <p className="text-xs uppercase tracking-widest text-[#cfc4c5] font-semibold">
                Your high-fashion archive is registered!
              </p>
            </div>

            {/* Simulated Receipt details block */}
            <div className="bg-[#131313] dark:bg-[#131313] light:bg-[#e0dede] border border-outline-variant/10 p-5 rounded-[2px] text-left space-y-3.5 text-xs font-mono">
              <div className="flex justify-between items-center text-[#e9c176] font-bold border-b border-outline-variant/10 pb-2">
                <span className="flex items-center gap-1">
                  <Receipt className="w-4 h-4" />
                  <span>REGULAR INVOICE</span>
                </span>
                <span>{completedOrder.id}</span>
              </div>

              <div className="space-y-1 text-[#cfc4c5]">
                <p><span className="text-zinc-500">RECIPIENT:</span> {completedOrder.fullName}</p>
                <p><span className="text-zinc-500">DISPATCH ZIP:</span> {completedOrder.address}</p>
                <p><span className="text-zinc-500">ITEMS COUNT:</span> {completedOrder.itemsCount} DESIGN DEPLOYMENTS</p>
                <p><span className="text-zinc-500">CHARGED TOTAL:</span> <span className="text-white font-bold">${completedOrder.total.toFixed(2)}</span></p>
              </div>

              <div className="border-t border-outline-variant/10 pt-2.5 text-[9px] text-[#988e90] space-y-1 uppercase tracking-wider">
                <div className="flex items-center space-x-1.5 text-green-400 font-bold">
                  <Truck className="w-3.5 h-3.5" />
                  <span>PREPARATION STAGE: ACTIVE PACKAGING</span>
                </div>
                <div className="flex items-center space-x-1.5 text-[#e9c176] font-bold">
                  <Box className="w-3.5 h-3.5" />
                  <span>DELIVERING ESTIMATE: ARRIVING IN 48 HOURS</span>
                </div>
              </div>
            </div>

            {/* Congratulations footer */}
            <p className="text-[10px] text-[#988e90] uppercase tracking-wider leading-relaxed">
               You have earned <span className="text-[#e9c176] font-bold">TIER 2 VIP membership status</span>. Re-visit the member centre on the navigation bar to monitor your pending containers inside the Wild Registry.
            </p>

            <button 
              onClick={() => setCompletedOrder(null)}
              className="w-full bg-[#e9c176] text-black font-headline text-xs font-bold uppercase tracking-[0.15em] py-4 rounded-[2px] hover:bg-white transition-colors"
            >
              CONTINUE DISCOVERING PIECES
            </button>

          </div>
        </div>
      )}

    </div>
  );
}
