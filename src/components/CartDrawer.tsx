import { useState, FormEvent } from 'react';
import { X, Plus, Minus, Trash2, ArrowRight, Check, ShoppingBag, MapPin, CreditCard, ChevronRight } from 'lucide-react';
import { CartItem, Product } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  updateQuantity: (id: string, q: number) => void;
  removeFromCart: (id: string) => void;
  onCheckoutSuccess: (orderId: string, details: { fullName: string; address: string; total: number }) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  updateQuantity,
  removeFromCart,
  onCheckoutSuccess
}: CartDrawerProps) {
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  // Form states
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [cardNum, setCardNum] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVV, setCardCVV] = useState('');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = Number(((subtotal * discountPercent) / 100).toFixed(2));
  const shippingFee = subtotal > 300 ? 0 : subtotal > 0 ? 15 : 0;
  const total = subtotal - discountAmount + shippingFee;

  const handlePromoApply = (e: FormEvent) => {
    e.preventDefault();
    const cleanCode = promoCode.trim().toUpperCase();
    if (cleanCode === 'MANIFESTO10') {
      setDiscountPercent(10);
      setPromoSuccess('Promo applied: -10% Off and Early VIP access active.');
      setPromoError('');
    } else if (cleanCode === 'WELCOMETOTHEMOVEMENT') {
      setDiscountPercent(15);
      setPromoSuccess('Core promo applied: -15% Off lookbook order.');
      setPromoError('');
    } else if (cleanCode) {
      setPromoError('Invalid coupon. Subscribe to our newsletter to receive active codes.');
      setPromoSuccess('');
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!fullName.trim()) errors.fullName = 'Full Name is required';
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) errors.email = 'Valid Email is required';
    if (!address.trim()) errors.address = 'Shipping Address is required';
    if (isCheckingOut) {
      if (!cardNum.replace(/\s/g, '').match(/^\d{16}$/)) errors.cardNum = '16-digit card number required';
      if (!cardExpiry.match(/^\d{2}\/\d{2}$/)) errors.cardExpiry = 'MM/YY required';
      if (!cardCVV.match(/^\d{3}$/)) errors.cardCVV = '3-digit CVV required';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleOrderSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Simulate elite submission callback
    const orderId = `WEMZ-${Math.floor(100000 + Math.random() * 900000)}`;
    onCheckoutSuccess(orderId, { fullName, address, total });
    setIsCheckingOut(false);
    
    // Reset inputs
    setFullName('');
    setEmail('');
    setAddress('');
    setCardNum('');
    setCardExpiry('');
    setCardCVV('');
    setPromoCode('');
    setDiscountPercent(0);
    setPromoSuccess('');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-lg bg-surface border-l border-outline-variant/30 flex flex-col h-full bg-[#131313] dark:bg-[#131313] text-[#e5e2e1] light:bg-[#f5f5f5] light:text-[#131313] light:border-neutral-300">
          
          {/* Header */}
          <div className="p-6 border-b border-outline-variant/30 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-5 h-5 text-[#e9c176]" />
              <h2 className="font-headline text-2xl uppercase tracking-wider">YOUR ARCHIVE</h2>
              <span className="bg-[#e9c176] text-black text-[10px] font-bold px-2 py-0.5 rounded-sm">
                {cartItems.reduce((acc, i) => acc + i.quantity, 0)}
              </span>
            </div>
            <button 
              onClick={onClose} 
              className="p-2 hover:bg-white/10 dark:hover:bg-white/10 light:hover:bg-black/5 transition-colors rounded"
            >
              <X className="w-5 h-5 text-current" />
            </button>
          </div>

          {/* Cart Contents */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cartItems.length === 0 ? (
              <div className="h-64 flex flex-col items-center justify-center text-center space-y-4">
                <p className="font-headline text-lg tracking-widest text-[#cfc4c5]">YOUR SHOPPING ARCHIVE IS EMPTY</p>
                <p className="text-xs text-[#988e90] max-w-xs uppercase tracking-wider">Explore our lookbook items or newly dropped catalog items to make a statement.</p>
                <button 
                  onClick={onClose}
                  className="bg-[#c2c2c2] hover:bg-white text-black text-xs font-bold uppercase tracking-widest px-8 py-3.5 transition-all rounded-[2px]"
                >
                  EXPLORE COLLECTIONS
                </button>
              </div>
            ) : !isCheckingOut ? (
              // Standard Cart Mode
              <div className="space-y-6">
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div 
                      key={item.id} 
                      className="flex gap-4 p-4 bg-[#1c1b1b] dark:bg-[#1c1b1b] light:bg-neutral-100 border border-outline-variant/10 rounded-[2px] transition-all"
                    >
                      <img 
                        src={item.product.image} 
                        alt={item.product.name} 
                        className="w-20 h-24 object-cover grayscale brightness-90 rounded-[2px]" 
                      />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <h3 className="font-headline text-sm uppercase tracking-wider font-bold">{item.product.name}</h3>
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="text-[#988e90] hover:text-red-400 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-xs text-[#cfc4c5] mt-0.5">{item.product.color}</p>
                          <span className="inline-block bg-[#2a2a2a] dark:bg-[#2a2a2a] light:bg-neutral-200 text-xs text-current font-bold px-2 py-[2px] mt-1.5 rounded-sm">
                            SIZE: {item.selectedSize}
                          </span>
                        </div>

                        <div className="flex justify-between items-center mt-2">
                          <div className="flex items-center space-x-1 border border-outline-variant/30 rounded-sm">
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                              className="p-1 px-2 text-[#988e90] hover:text-white transition-colors disabled:opacity-30"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 text-xs font-bold">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-1 px-2 text-[#988e90] hover:text-white transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <p className="font-bold text-sm text-[#e9c176]">${(item.product.price * item.quantity).toFixed(0)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Promo Code Entry */}
                <form onSubmit={handlePromoApply} className="border-t border-b border-outline-variant/20 py-4">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#cfc4c5] mb-2">DO YOU HAVE A PROMO CODE?</p>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="e.g. MANIFESTO10"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-1 bg-transparent border border-outline-variant/40 rounded-[2px] px-3 py-2 text-xs uppercase tracking-widest text-current focus:ring-1 focus:ring-[#e9c176] focus:outline-none"
                    />
                    <button 
                      type="submit"
                      className="bg-transparent hover:bg-white hover:text-black border border-current text-xs font-bold uppercase tracking-widest px-4 transition-all rounded-[2px]"
                    >
                      APPLY
                    </button>
                  </div>
                  {promoError && <p className="text-[10px] text-red-400 mt-1 uppercase tracking-wider">{promoError}</p>}
                  {promoSuccess && <p className="text-[10px] text-green-400 mt-1 uppercase tracking-wider">{promoSuccess}</p>}
                </form>
              </div>
            ) : (
              // Checkout Mode (Details Form)
              <form onSubmit={handleOrderSubmit} className="space-y-5 animate-fadeIn">
                <div className="flex items-center space-x-2 text-[#e9c176] mb-4">
                  <MapPin className="w-4 h-4" />
                  <span className="font-headline text-xs uppercase tracking-widest font-bold">SHIPPING DETAILS</span>
                </div>
                
                <div className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-[#cfc4c5] mb-1">RECIPIENT FULL NAME</label>
                    <input 
                      type="text" 
                      placeholder="e.g. MARCUS AURELIUS"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className={`w-full bg-[#1c1b1b] dark:bg-[#1c1b1b] light:bg-[#e0dede] border ${formErrors.fullName ? 'border-red-500' : 'border-outline-variant/40'} px-3 py-2.5 text-xs text-current rounded-[2px] tracking-widest uppercase focus:outline-none focus:ring-1 focus:ring-[#e9c176]`}
                    />
                    {formErrors.fullName && <p className="text-[10px] text-red-400 uppercase tracking-widest mt-1">{formErrors.fullName}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-[#cfc4c5] mb-1">EMAIL ADDRESS (FOR INVOICING)</label>
                    <input 
                      type="email" 
                      placeholder="e.g. MARCUS@WEMZSTUDIO.COM"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`w-full bg-[#1c1b1b] dark:bg-[#1c1b1b] light:bg-[#e0dede] border ${formErrors.email ? 'border-red-500' : 'border-outline-variant/40'} px-3 py-2.5 text-xs text-current rounded-[2px] tracking-widest uppercase focus:outline-none focus:ring-1 focus:ring-[#e9c176]`}
                    />
                    {formErrors.email && <p className="text-[10px] text-red-400 uppercase tracking-widest mt-1">{formErrors.email}</p>}
                  </div>

                  {/* Address */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-[#cfc4c5] mb-1">SHIPPING HOME ADDRESS</label>
                    <input 
                      type="text" 
                      placeholder="e.g. 88 BRUTALIST ST, LONDON, UK"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className={`w-full bg-[#1c1b1b] dark:bg-[#1c1b1b] light:bg-[#e0dede] border ${formErrors.address ? 'border-red-500' : 'border-outline-variant/40'} px-3 py-2.5 text-xs text-current rounded-[2px] tracking-widest uppercase focus:outline-none focus:ring-1 focus:ring-[#e9c176]`}
                    />
                    {formErrors.address && <p className="text-[10px] text-red-400 uppercase tracking-widest mt-1">{formErrors.address}</p>}
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-[#e9c176] mt-6 mb-4 pt-4 border-t border-outline-variant/20">
                  <CreditCard className="w-4 h-4" />
                  <span className="font-headline text-xs uppercase tracking-widest font-bold">SECURE PAYMENT</span>
                </div>

                <div className="space-y-4">
                  {/* Card Number */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-[#cfc4c5] mb-1">CREDIT CARD NUMBER</label>
                    <input 
                      type="text" 
                      maxLength={19}
                      placeholder="4111 2222 3333 4444"
                      value={cardNum}
                      onChange={(e) => setCardNum(e.target.value.replace(/[^\d]/g, '').replace(/(.{4})/g, '$1 ').trim())}
                      className={`w-full bg-[#1c1b1b] dark:bg-[#1c1b1b] light:bg-[#e0dede] border ${formErrors.cardNum ? 'border-red-500' : 'border-outline-variant/40'} px-3 py-2.5 text-xs text-current rounded-[2px] tracking-widest focus:outline-none focus:ring-1 focus:ring-[#e9c176]`}
                    />
                    {formErrors.cardNum && <p className="text-[10px] text-red-400 uppercase tracking-widest mt-1">{formErrors.cardNum}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Expiry */}
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-[#cfc4c5] mb-1">EXPIRY DATE</label>
                      <input 
                        type="text" 
                        maxLength={5}
                        placeholder="MM/YY"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className={`w-full bg-[#1c1b1b] dark:bg-[#1c1b1b] light:bg-[#e0dede] border ${formErrors.cardExpiry ? 'border-red-500' : 'border-outline-variant/40'} px-3 py-2.5 text-xs text-current rounded-[2px] tracking-widest focus:outline-none focus:ring-1 focus:ring-[#e9c176]`}
                      />
                      {formErrors.cardExpiry && <p className="text-[10px] text-red-400 uppercase tracking-widest mt-1">{formErrors.cardExpiry}</p>}
                    </div>

                    {/* CVV */}
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-[#cfc4c5] mb-1">CVV SECURE</label>
                      <input 
                        type="password" 
                        maxLength={3}
                        placeholder="000"
                        value={cardCVV}
                        onChange={(e) => setCardCVV(e.target.value)}
                        className={`w-full bg-[#1c1b1b] dark:bg-[#1c1b1b] light:bg-[#e0dede] border ${formErrors.cardCVV ? 'border-red-500' : 'border-outline-variant/40'} px-3 py-2.5 text-xs text-current rounded-[2px] tracking-widest focus:outline-none focus:ring-1 focus:ring-[#e9c176]`}
                      />
                      {formErrors.cardCVV && <p className="text-[10px] text-red-400 uppercase tracking-widest mt-1">{formErrors.cardCVV}</p>}
                    </div>
                  </div>
                </div>

                <div className="bg-[#1c1b1b] dark:bg-[#1c1b1b] light:bg-[#ececec] p-4 border border-outline-variant/20 rounded-[2px] text-[10px] text-[#988e90] uppercase tracking-wider space-y-1 mt-4">
                  <div className="flex items-center space-x-2 text-green-400 font-bold mb-1">
                    <Check className="w-3.5 h-3.5" />
                    <span>ENCRYPTED TRANSACTIONS SECURED BY WEMZ CO.</span>
                  </div>
                  <p>Guaranteed 100% security with strict authentication protocols. Free 30-day returns on original packages.</p>
                </div>

                <div className="pt-4 flex gap-4">
                  <button 
                    type="button"
                    onClick={() => setIsCheckingOut(false)}
                    className="w-1/2 border border-outline-variant text-[#988e90] py-4 text-xs font-bold uppercase tracking-widest hover:text-white hover:border-white transition-all rounded-[2px]"
                  >
                    BACK TO SELECTION
                  </button>
                  <button 
                    type="submit"
                    className="w-1/2 bg-[#e9c176] text-black hover:bg-white py-4 text-xs font-bold uppercase tracking-widest transition-all rounded-[2px]"
                  >
                    CONFIRM PURCHASE
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Footer Totals */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-outline-variant/30 space-y-4 bg-[#0e0e0e] dark:bg-[#0e0e0e] light:bg-neutral-200">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-[#cfc4c5]">
                  <span>SUBTOTAL</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-green-400">
                    <span>DISCOUNT ({discountPercent}%)</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#cfc4c5]">
                  <span>SHIPPING & EXPEDITING</span>
                  <span>{shippingFee === 0 ? 'FREE OVER $300' : `$${shippingFee.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between font-headline text-lg uppercase font-bold text-current pt-1.5 border-t border-outline-variant/10">
                  <span className="text-[#e9c176]">TOTAL ARCHIVE</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              {!isCheckingOut && (
                <button 
                  onClick={() => setIsCheckingOut(true)}
                  className="w-full bg-[#e2e2e2] dark:bg-primary-fixed dark:text-on-primary-fixed light:bg-black light:text-white hover:bg-white hover:text-black transition-all flex items-center justify-center space-x-2 py-4 font-headline uppercase tracking-[0.15em] text-xs font-bold rounded-[2px]"
                >
                  <span>PROCEED TO CHECKOUT</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
