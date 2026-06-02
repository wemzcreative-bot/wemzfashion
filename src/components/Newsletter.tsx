import { useState, FormEvent } from 'react';
import { Mail, CheckCircle2, Ticket } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };

  return (
    <section className="py-24 md:py-32 bg-[#131313] dark:bg-[#131313] light:bg-[#f5f5f5] border-t border-outline-variant/10 transition-all duration-300">
      <div className="px-6 md:px-20 max-w-4xl mx-auto text-center space-y-8">
        
        {/* Subtle icon marker */}
        <div className="mx-auto h-12 w-12 rounded-full bg-[#e9c176]/10 text-[#e9c176] flex items-center justify-center">
          <Mail className="w-5 h-5 animate-pulse" />
        </div>

        <div className="space-y-3">
          <p className="font-sans text-xs font-bold uppercase tracking-[0.25em] text-[#e9c176]">RECEIVE OUR PHILOSOPHY</p>
          <h2 className="font-headline text-3xl md:text-6xl font-heavy uppercase leading-tight">JOIN THE STATEMENT TEAM</h2>
          <p className="text-xs md:text-sm text-[#cfc4c5] uppercase tracking-wider max-w-lg mx-auto leading-relaxed">
            No endless marketing pitch. Just priority drops, early lookbook archives, and core statements.
          </p>
        </div>

        {subscribed ? (
          <div className="bg-[#1c1b1b]/80 dark:bg-[#1c1b1b]/80 light:bg-[#ececec] border border-current p-6 rounded-[2px] max-w-md mx-auto space-y-3 animate-scaleUp text-[#e5e2e1] light:text-black">
            <div className="flex items-center justify-center space-x-2 text-[#e9c176]">
              <CheckCircle2 className="w-5 h-5" />
              <span className="font-headline text-sm font-bold uppercase tracking-wider">REGISTRATION SUCCESSFUL</span>
            </div>
            
            <p className="text-xs uppercase tracking-wider text-[#cfc4c5]">
              You are now prioritized for early VIP arrivals. Enjoy this welcome code on checkout:
            </p>

            <div className="bg-[#2a2a2a] dark:bg-[#2a2a2a] light:bg-white p-3 rounded-md border border-[#e9c176]/30 flex items-center justify-between">
              <span className="font-mono text-xs text-[#cfc4c5]">COUPON:</span>
              <span className="font-mono text-sm font-bold text-[#e9c176] tracking-widest flex items-center gap-1.5">
                <Ticket className="w-3.5 h-3.5 text-[#e9c176]" />
                MANIFESTO10
              </span>
            </div>
            <p className="text-[10px] text-[#988e90] uppercase tracking-widest">Enter coupon inside the Cart Drawer to trigger -10% Off your lookbook order.</p>
          </div>
        ) : (
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="ENTER YOUR EMAIL ARCHIVE"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-[#131313] dark:bg-[#131313] light:bg-white border border-outline-variant/40 rounded-[2px] px-4 py-3 text-xs uppercase tracking-widest text-[#e5e2e1] light:text-neutral-900 focus:ring-1 focus:ring-[#e9c176] focus:outline-none placeholder-[#cfc4c5]"
            />
            <button 
              type="submit"
              className="bg-[#e5e2e1] hover:bg-white text-black py-3 px-8 text-xs font-headline font-bold uppercase tracking-widest transition-all rounded-[2px] cursor-pointer"
            >
              SUBSCRIBE
            </button>
          </form>
        )}

      </div>
    </section>
  );
}
