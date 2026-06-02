import { X, User, ShieldCheck, MapPin, ClipboardList, RefreshCcw } from 'lucide-react';
import { Order } from '../types';

interface ProfileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
}

export default function ProfileDrawer({ isOpen, onClose, orders }: ProfileDrawerProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-surface border-l border-outline-variant/30 flex flex-col h-full bg-[#131313] text-[#e5e2e1] light:bg-[#f5f5f5] light:text-[#131313] light:border-neutral-300">
          
          {/* Header */}
          <div className="p-6 border-b border-outline-variant/30 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <User className="text-[#e9c176] w-5 h-5" />
              <h2 className="font-headline text-2xl uppercase tracking-wider">MEMBER CENTRE</h2>
            </div>
            <button 
              onClick={onClose} 
              className="p-2 hover:bg-white/10 dark:hover:bg-white/10 light:hover:bg-black/5 rounded transition-colors"
            >
              <X className="w-5 h-5 text-current" />
            </button>
          </div>

          {/* Scrollable contents */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            
            {/* Upper profile card widget */}
            <div className="bg-[#1c1b1b] dark:bg-[#1c1b1b] light:bg-[#e0dede] border border-outline-variant/20 p-5 rounded-[2px] transition-all space-y-4">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-[#e9c176] text-black font-extrabold flex items-center justify-center font-headline text-xl">
                  WM
                </div>
                <div>
                  <h3 className="font-headline text-base font-bold uppercase tracking-wide">WELCOME BACK, STATEMENT LEADER</h3>
                  <div className="flex items-center space-x-1 text-[10px] text-green-400 font-bold uppercase tracking-widest mt-0.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>ELITE LEVEL 2 MEMBERSHIP ACTIVE</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-outline-variant/10 pt-4 grid grid-cols-2 gap-4 text-[10px] uppercase tracking-wider text-[#988e90]">
                <div>
                  <span className="block font-bold">CURRENT LEVEL</span>
                  <span className="text-current font-bold text-xs">TIER 1 ARCHIVE LEVEL</span>
                </div>
                <div>
                  <span className="block font-bold">TOTAL DISPATCHES</span>
                  <span className="text-current font-bold text-xs">{orders.length} REGISTERED</span>
                </div>
              </div>
            </div>

            {/* Current Active order histories */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2 border-b border-outline-variant/10 pb-2">
                <ClipboardList className="w-4 h-4 text-[#e9c176]" />
                <h4 className="font-headline text-xs font-bold uppercase tracking-widest">ORDER DEPLOYMENTS HISTORY</h4>
              </div>

              {orders.length === 0 ? (
                <div className="py-8 text-center text-xs text-[#cfc4c5] uppercase tracking-wider space-y-1">
                  <p>NO COMPLETED STATEMENTS YET</p>
                  <p className="text-[#988e90] text-[10px]">Your purchases will deploy directly into this secure registry panel.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((ord) => (
                    <div 
                      key={ord.id}
                      className="bg-[#1c1b1b] dark:bg-[#1c1b1b] light:bg-[#e6e6e6] border border-outline-variant/20 p-4 rounded-[2px] text-xs space-y-3"
                    >
                      <div className="flex justify-between items-center text-[10px] font-mono text-[#e9c176] font-bold">
                        <span>ID: {ord.id}</span>
                        <span>{ord.date}</span>
                      </div>

                      <div className="border-t border-b border-outline-variant/10 py-2.5 space-y-1">
                        {ord.items.map((it, idx) => (
                          <div key={idx} className="flex justify-between uppercase text-[11px] font-bold">
                            <span>{it.product.name} (SZ: {it.selectedSize}) x{it.quantity}</span>
                            <span>${(it.product.price * it.quantity).toFixed(0)}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex justify-between items-center text-[10px] uppercase text-[#cfc4c5] tracking-wider">
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-3 h-3 text-[#e9c176]" />
                          <span className="truncate max-w-[150px]">{ord.address}</span>
                        </div>
                        <div className="font-bold text-[#e9c176]">
                          TOTAL PAYMED: ${ord.total.toFixed(0)}
                        </div>
                      </div>

                      {/* Tracking simulation info */}
                      <div className="bg-green-500/10 text-green-400 border border-green-500/20 p-2.5 rounded-sm text-[10px] flex items-center space-x-2 font-mono">
                        <RefreshCcw className="w-3.5 h-3.5 animate-spin" />
                        <span className="uppercase tracking-wider">STAGE: ENROUTE TO COMPILING FACILITY</span>
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Membership VIP Perks */}
            <div className="border-t border-outline-variant/20 pt-6 space-y-3 text-[11px] text-[#cfc4c5] uppercase tracking-wider">
              <span className="block font-headline text-xs font-bold text-current">TIER 2 VIP PRIVILEGES</span>
              <ul className="space-y-1.5 list-disc pl-4 font-light">
                <li>Complimentary expedited air container shipping models</li>
                <li>Exclusive pre-order windows 24hr prior to wild catalog drop</li>
                <li>Dedicated line access with brutalist design concierges</li>
              </ul>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
