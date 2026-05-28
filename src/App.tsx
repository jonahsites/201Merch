/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Flame, 
  Volume2, 
  VolumeX, 
  SlidersHorizontal, 
  ShoppingBag, 
  Sparkles, 
  Instagram, 
  Twitter, 
  Milestone, 
  Mail, 
  TrendingUp, 
  Star 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, CartItem } from './types';
import { PRODUCTS } from './data';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import BrandHeritage from './components/BrandHeritage';
import CheckoutReceiptModal from './components/CheckoutReceiptModal';

export default function App() {
  const [cart, setCart] = React.useState<CartItem[]>([]);
  const [activeCollection, setActiveCollection] = React.useState<string>('all');
  const [activeSection, setActiveSection] = React.useState<string>('catalog');
  const [isReceiptOpen, setIsReceiptOpen] = React.useState(false);
  const [isBeatPlaying, setIsBeatPlaying] = React.useState(false);
  const [newsletterEmail, setNewsletterEmail] = React.useState('');
  const [isJoinedNewsletter, setIsJoinedNewsletter] = React.useState(false);

  // Beat synthesizer ref properties
  const audioContextRef = React.useRef<AudioContext | null>(null);
  const beatIntervalRef = React.useRef<number | null>(null);

  // Cart Handlers
  const handleAddToCart = (item: Omit<CartItem, 'id' | 'quantity'>) => {
    // Generate a unique ID based on product details and custom terms
    const customSuffix = item.customName && item.customNumber 
      ? `-${item.customName}-${item.customNumber}` 
      : '';
    const uniqueId = `${item.product.id}-${item.selectedSize}-${item.selectedColor.hex}${customSuffix}`;

    setCart((prevCart) => {
      const matchIndex = prevCart.findIndex((ci) => ci.id === uniqueId);
      if (matchIndex !== -1) {
        const updated = [...prevCart];
        updated[matchIndex].quantity += 1;
        return updated;
      } else {
        return [...prevCart, { ...item, id: uniqueId, quantity: 1 } as CartItem];
      }
    });

    // Subtly play success snap synth audio sound
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.15);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } catch (e) {}
  };

  const handleRemoveFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
  };

  const handleUpdateQuantity = (cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveFromCart(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, quantity: newQty } : item))
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // AMBIENT URBAN BEAT LOOP - Pure CSS Synth rhythms!
  const startUrbanBeatLoop = () => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      
      const ctx = audioContextRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      let step = 0;
      const stepDuration = 0.35; // Lo-Fi Hip Hop tempo (~85 BPM)

      const triggerDrumSound = (time: number, drumType: 'kick' | 'snare' | 'hat') => {
        // Kick synthesis
        if (drumType === 'kick') {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          
          osc.frequency.setValueAtTime(120, time);
          osc.frequency.exponentialRampToValueAtTime(45, time + 0.18);
          
          gain.gain.setValueAtTime(0.3, time);
          gain.gain.linearRampToValueAtTime(0.001, time + 0.18);
          
          osc.start(time);
          osc.stop(time + 0.18);
        }
        
        // Snare Synthesis
        if (drumType === 'snare') {
          // White noise buffer for dry snare tail
          const bufferSize = ctx.sampleRate * 0.15;
          const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
          const data = buffer.getChannelData(0);
          for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
          }
          const noise = ctx.createBufferSource();
          noise.buffer = buffer;
          
          const noiseFilter = ctx.createBiquadFilter();
          noiseFilter.type = 'bandpass';
          noiseFilter.frequency.value = 1000;
          
          const gain = ctx.createGain();
          noise.connect(noiseFilter);
          noiseFilter.connect(gain);
          gain.connect(ctx.destination);
          
          gain.gain.setValueAtTime(0.08, time);
          gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.15);
          
          // Snare snappy transient tone
          const osc = ctx.createOscillator();
          const oscGain = ctx.createGain();
          osc.connect(oscGain);
          oscGain.connect(ctx.destination);
          osc.frequency.setValueAtTime(180, time);
          oscGain.gain.setValueAtTime(0.05, time);
          oscGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.1);
          
          osc.start(time);
          osc.stop(time + 0.1);
          
          noise.start(time);
          noise.stop(time + 0.15);
        }

        // Closed Hihat Synthesis
        if (drumType === 'hat') {
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();
          
          osc.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);
          
          osc.type = 'triangle';
          osc.frequency.value = 10000;
          filter.type = 'highpass';
          filter.frequency.value = 8000;
          
          gain.gain.setValueAtTime(0.015, time);
          gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.05);
          
          osc.start(time);
          osc.stop(time + 0.05);
        }
      };

      const scheduler = () => {
        const lookAhead = 0.1;
        const now = ctx.currentTime;
        
        // Loop tracks a standard 4/4 urban lo-fi hip hop pattern
        // Step 0: Kick + Hat, Step 1: Hat, Step 2: Hat, Step 3: Hat,
        // Step 4: Snare + Hat, Step 5: Hat, Step 6: Hat, Step 7: Kick + Hat,
        // Step 8: Kick + Hat, Step 9: Hat, Step 10: Hat, Step 11: Hat,
        // Step 12: Snare + Hat, Step 13: Hat, Step 14: Hat, Step 15: Hat (Loop)
        const scheduledTime = now + lookAhead;

        // Metronome logic
        if (step % 2 === 0) {
          triggerDrumSound(scheduledTime, 'hat');
        }
        
        if (step === 0 || step === 7 || step === 8) {
          triggerDrumSound(scheduledTime, 'kick');
        } else if (step === 4 || step === 12) {
          triggerDrumSound(scheduledTime, 'snare');
        }

        step = (step + 1) % 16;
      };

      // Poll scheduler
      const beatTimer = window.setInterval(scheduler, stepDuration * 1000);
      beatIntervalRef.current = beatTimer;
      setIsBeatPlaying(true);
    } catch (e) {
      console.warn('Synth system blocked:', e);
    }
  };

  const stopUrbanBeatLoop = () => {
    if (beatIntervalRef.current) {
      clearInterval(beatIntervalRef.current);
      beatIntervalRef.current = null;
    }
    setIsBeatPlaying(false);
  };

  const toggleSoundbeat = () => {
    if (isBeatPlaying) {
      stopUrbanBeatLoop();
    } else {
      startUrbanBeatLoop();
    }
  };

  // Cleanup loop on unmount
  React.useEffect(() => {
    return () => {
      if (beatIntervalRef.current) {
        clearInterval(beatIntervalRef.current);
      }
    };
  }, []);

  // Filter Catalog selection
  const filteredProducts = PRODUCTS.filter((product) => {
    if (activeCollection === 'all') return true;
    return product.collection === activeCollection;
  });

  // Newsletter Submit
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setIsJoinedNewsletter(true);
      setNewsletterEmail('');
      setTimeout(() => setIsJoinedNewsletter(false), 4000);
    }
  };

  return (
    <div id="main-root-workspace" className="min-h-screen bg-jetblack text-white relative font-sans select-none selection:bg-carolina selection:text-jetblack overflow-x-hidden">
      
      {/* Background neon ambient spot glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 h-96 w-96 rounded-full bg-carolina/5 blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-1/4 left-[10%] h-80 w-80 rounded-full bg-carolina/5 blur-[110px] pointer-events-none z-0"></div>

      {/* STICKY STYLISH ACCESSORY BAR ON TOP EDGE */}
      <div className="w-full bg-[#050505] border-b border-white/5 py-1.5 px-4 text-center select-none relative z-50 text-[10px] tracking-[0.2em] font-mono text-silver/60 flex items-center justify-between">
        <div className="hidden sm:flex items-center space-x-2">
          <span>ESTABLISHED IN NEW JERSEY</span>
          <span className="text-carolina">● ORIGINAL APPAREL</span>
        </div>
        <div className="mx-auto sm:mx-0 flex items-center space-x-1">
          <Flame className="h-3.5 w-3.5 text-carolina animate-pulse" />
          <span>THIS IS 201. • FREE DOMESTIC DELIVERIES</span>
        </div>
        
        {/* SYNTH SPEED CONTROL FLIERS */}
        <div className="hidden md:flex items-center space-x-2">
          <button
            onClick={toggleSoundbeat}
            className={`p-1 rounded-sm border flex items-center space-x-1.5 transition-all cursor-pointer ${
              isBeatPlaying 
                ? 'border-carolina bg-carolina/10 text-carolina' 
                : 'border-silver/10 hover:border-silver/30 text-silver/50 hover:text-white'
            }`}
            title="Toggle lo-fi athletic synth loop background music"
          >
            {isBeatPlaying ? <Volume2 className="h-3 w-3" /> : <VolumeX className="h-3 w-3" />}
            <span className="text-[9px] uppercase font-bold tracking-widest leading-none">LO-FI BEAT: {isBeatPlaying ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </div>

      {/* CORE MODULAR COUPLING PORTALS */}
      <Header
        cart={cart}
        onRemoveFromCart={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateQuantity}
        onOpenCheckout={() => setIsReceiptOpen(true)}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* HERO BANNER ENTRY LAYOUT */}
      <Hero
        onExploreClick={() => {
          setActiveSection('catalog');
          const el = document.getElementById('catalog');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
      />

      {/* PRODUCT DISPLAY SECTION */}
      <section id="catalog" className="py-24 bg-jetblack border-b border-carolina/10 relative bg-grit">
        
        {/* Horizontal background titles */}
        <div className="absolute left-8 top-12 origin-left -rotate-90 text-[110px] font-athletic tracking-widest text-[#151515] select-none uppercase pointer-events-none leading-none">
          STREET ARMOR
        </div>

        <div className="mx-auto max-w-7xl px-4 md:px-8 relative z-10">
          
          {/* Section titles */}
          <div className="text-left mb-12">
            <span className="font-mono text-xs font-bold tracking-widest text-carolina uppercase block mb-1">
              CURRENT CATALOG RANGES
            </span>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h2 className="font-athletic text-5xl md:text-7xl font-bold italic text-white uppercase leading-none tracking-tight">
                  EXPLORE <span className="text-carolina">THE RELEASE</span>
                </h2>
                <p className="font-sans text-sm text-silver/60 mt-2 max-w-lg">
                  Engineered for active training and real street environments. Structured into premium themed collections, designed with heavy organic cottons and precise stitch finishes.
                </p>
              </div>

              {/* Filtering Controls */}
              <div className="flex flex-wrap gap-2 pt-2 md:pt-0">
                {['all', 'Core', 'Built on Family', 'All Black', 'Carolina', 'Code Pink', 'Legacy'].map((col) => {
                  const isSelected = activeCollection === col;
                  let btnStyle = "border border-silver/10 hover:border-carolina text-silver hover:text-white hover:bg-[#0c0c0c]";
                  
                  if (isSelected) {
                    if (col === 'All Black') {
                      btnStyle = "bg-black text-white border-2 border-white hover:bg-black/90 font-extrabold shadow-[0_0_15px_rgba(255,255,255,0.25)] scale-[1.03]";
                    } else if (col === 'Carolina') {
                      btnStyle = "bg-carolina text-jetblack border-2 border-carolina font-extrabold shadow-[0_0_15px_rgba(107,174,214,0.3)] scale-[1.03]";
                    } else if (col === 'Code Pink') {
                      btnStyle = "bg-[#FFC0CB] text-jetblack border-2 border-white font-extrabold shadow-[0_0_15px_rgba(255,192,203,0.3)] scale-[1.03]";
                    } else {
                      btnStyle = "bg-carolina text-jetblack font-extrabold border-2 border-carolina scale-[1.03]";
                    }
                  }

                  return (
                    <button
                      key={col}
                      id={`filter-${col.replace(/\s+/g, '-').toLowerCase()}`}
                      onClick={() => setActiveCollection(col)}
                      className={`h-10 px-4 rounded-none font-athletic text-base tracking-wider uppercase transition-all duration-300 cursor-pointer ${btnStyle}`}
                    >
                      {col === 'all' ? 'ALL DROPS' : col === 'All Black' ? '★ ALL BLACK DROP' : col}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Products Catalog grids */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>

        </div>
      </section>

      {/* BRAND ETHOS STORY & PILLARS PANEL */}
      <BrandHeritage />

      {/* INSTAGRAM SOCIAL GRID CREW MOCKUP */}
      <section className="py-20 bg-coal relative border-b border-carolina/10 overflow-hidden bg-grit">
        <div className="mx-auto max-w-7xl px-4 md:px-8 relative z-10">
          <div className="text-center mb-12">
            <a 
              href="https://www.instagram.com/201customsllc?utm_source=qr" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center space-x-2 text-carolina hover:text-white transition-colors mb-2 cursor-pointer"
            >
              <Instagram className="h-4 w-4" />
              <span className="font-mono text-xs tracking-widest font-semibold uppercase">@201CUSTOMSLLC FEED</span>
            </a>
            <h3 className="font-athletic text-4xl md:text-6.5xl font-black italic text-white uppercase leading-none">
              MEMBER FIT OUTS IN THE STREET
            </h3>
            <p className="font-sans text-sm text-silver/50 tracking-wide mt-1">
              Tag <span className="text-carolina">#201CUSTOMS</span> on Instagram to highlight your fit and be featured.
            </p>
          </div>

          {/* Instagram Bento style images selection layout using fine placeholder CDN models grids */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { id: 'sc-1', tag: '@karl.street', num: '99', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&h=400&q=80' },
              { id: 'sc-2', tag: '@mia.courts', num: '03', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&h=400&q=80' },
              { id: 'sc-3', tag: '@darnell.built', num: '11', img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=400&h=400&q=80' },
              { id: 'sc-4', tag: '@reina.201', num: '201', img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&h=400&q=80' }
            ].map((crew, id) => (
              <div key={crew.id} className="relative group aspect-square rounded-sm overflow-hidden border border-silver/10 hover:border-carolina/50 transition-all duration-300">
                <img
                  src={crew.img}
                  alt={crew.tag}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 filter grayscale contrast-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Micro hovering specs labels */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent flex flex-col justify-end p-4 opacity-80 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
                  <span className="font-athletic text-2xl text-carolina font-bold leading-none">{crew.num}</span>
                  <span className="font-mono text-[10px] text-white tracking-widest uppercase">{crew.tag}</span>
                  <div className="h-0.5 w-6 bg-carolina mt-1.5"></div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CORE LOWER NEWSLETTER SECTION */}
      <section className="py-16 bg-jetblack text-white relative">
        <div className="mx-auto max-w-4xl px-4 md:px-8 text-center relative z-10">
          <div className="max-w-2xl mx-auto space-y-4">
            <Mail className="h-7 w-7 text-carolina mx-auto animate-bounce" />
            <h3 className="font-athletic text-3xl md:text-5xl font-extrabold uppercase italic tracking-wide">
              SUBSCRIBE FOR EXCLUSIVE UPDATES
            </h3>
            <p className="font-sans text-xs md:text-sm text-silver/60 max-w-md mx-auto leading-relaxed">
              Join the movement. Enter your email to receive first access to limited edition athletic-wear collections, exclusive discounts, and drop notifications.
            </p>

            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row items-stretch gap-2 max-w-md mx-auto pt-2">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="ENTER EMAIL FOR DROP ALERTS"
                required
                className="flex-1 bg-[#121212] border border-silver/15 px-4 py-3 text-white placeholder-silver/30 font-athletic text-xl tracking-widest uppercase focus:outline-none focus:border-carolina focus:ring-1 focus:ring-carolina/20 transition-all rounded-sm"
              />
              <button
                type="submit"
                className="bg-carolina hover:bg-[#5aa4cc] text-jetblack font-athletic text-xl font-bold tracking-widest px-6 py-3 transition-all duration-300 rounded-sm cursor-pointer"
              >
                JOIN MOVEMENT
              </button>
            </form>

            <AnimatePresence>
              {isJoinedNewsletter && (
                <motion.p
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="font-mono text-xs text-green-400 mt-2 font-bold uppercase"
                >
                  ★ Welcome to the 201 family. You will be notified on our next drop!
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* FOOTER DIVISION BAR */}
      <footer className="bg-[#050505] border-t border-white/5 py-12 relative z-10 font-mono text-[10px] text-silver/50">
        
        {/* Giant footer branded text backdrop elements */}
        <div className="absolute inset-x-0 top-0 overflow-hidden select-none pointer-events-none opacity-[0.02]">
          <span className="font-athletic font-black text-[220px] text-white tracking-widest uppercase italic leading-none whitespace-nowrap block text-center">
            201 CULTURE SQUAD
          </span>
        </div>

        <div className="mx-auto max-w-7xl px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 relative z-20">
          
          {/* Main Footer Column */}
          <div className="md:col-span-4 space-y-4 text-left">
            <div className="flex items-center space-x-2">
              {/* Logo block */}
              <div className="h-8 w-8 rounded-sm bg-carolina/15 border border-carolina text-white font-athletic text-xl font-bold flex items-center justify-center italic">
                21
              </div>
              <span className="font-athletic text-2xl font-bold tracking-wider text-white uppercase leading-none">
                201 <span className="font-brush text-carolina text-lg">CULTURE</span>
              </span>
            </div>

            <p className="font-sans text-xs text-silver/60 leading-relaxed font-light">
              Designing premium sports apparel and urban lifestyle garments since day one. Built on Family, Driven by Legacy.
            </p>

            {/* Quick social indices */}
            <div className="flex space-x-3 pt-2">
              <a href="https://www.instagram.com/201customsllc?utm_source=qr" target="_blank" rel="noopener noreferrer" className="p-2 border border-silver/10 hover:border-carolina rounded-xs text-silver hover:text-carolina transition-colors cursor-pointer" aria-label="Our Instagram profile">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="https://www.instagram.com/201customsllc?utm_source=qr" target="_blank" rel="noopener noreferrer" className="p-2 border border-silver/10 hover:border-carolina rounded-xs text-silver hover:text-carolina transition-colors cursor-pointer" aria-label="Our Twitter profile">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#catalog" className="p-2 border border-silver/10 hover:border-carolina rounded-xs text-silver hover:text-carolina transition-colors cursor-pointer" aria-label="Join the community loop">
                <Flame className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Decorative navigation anchors */}
          <div className="md:col-span-5 grid grid-cols-2 gap-4 text-left">
            <div>
              <span className="font-bold text-white tracking-wider block mb-3 uppercase">NAVIGATION</span>
              <ul className="space-y-1.5 font-medium">
                <li>
                  <a href="#catalog" className="hover:text-carolina transition-colors block">COLLECTIONS</a>
                </li>
                <li>
                  <a href="#heritage" className="hover:text-carolina transition-colors block">OUR STORY</a>
                </li>
                <li>
                  <a href="https://www.instagram.com/201customsllc?utm_source=qr" target="_blank" rel="noopener noreferrer" className="hover:text-carolina transition-colors block">INSTAGRAM UPDATES</a>
                </li>
              </ul>
            </div>
            <div>
              <span className="font-bold text-white tracking-wider block mb-3 uppercase">CUSTOMER CARE</span>
              <ul className="space-y-1.5 font-medium border-none p-0 bg-transparent">
                <li><a href="#catalog" className="hover:text-carolina transition-colors block">SHIPPING INFO</a></li>
                <li><a href="#catalog" className="hover:text-carolina transition-colors block">RETURNS & REFUNDS</a></li>
                <li><a href="#catalog" className="hover:text-carolina transition-colors block">RETAIL SIZING GUIDE</a></li>
                <li><a href="#catalog" className="hover:text-carolina transition-colors block">SUPPORT DEPOT</a></li>
              </ul>
            </div>
          </div>

          {/* Brand Promise */}
          <div className="md:col-span-3 space-y-3 text-left">
            <span className="font-bold text-white tracking-wider block uppercase">OUR PROMISE</span>
            <div className="bg-[#0c0c0c] border border-white/5 p-4 font-mono text-[10px] text-silver/60 space-y-2 rounded-sm leading-normal">
              <p>Simple designs. Premium materials. Hand-crafted precision. That is what makes 201 official.</p>
              <div className="h-px bg-white/5 my-2"></div>
              <div className="text-carolina font-bold tracking-widest">BUILT ON FAMILY • FOR THE CULTURE</div>
            </div>
          </div>

        </div>

        {/* Global low end Copyright banner */}
        <div className="border-t border-white/5 mt-10 pt-6 text-center max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-silver/40">
          <span>© 2026 201 APPAREL // ALL RIGHTS RESERVED. ATHLETIC AND STREET CULTURE INC.</span>
          <span className="text-carolina">"BUILT DIFFERENT. DESTINED FOR MORE. THIS IS 201."</span>
        </div>

      </footer>

      {/* SECURE CHECKOUT THERMAL RECEIPT SLIDEOUT ACTION */}
      <AnimatePresence>
        {isReceiptOpen && (
          <CheckoutReceiptModal
            isOpen={isReceiptOpen}
            onClose={() => setIsReceiptOpen(false)}
            cart={cart}
            onClearCart={handleClearCart}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
