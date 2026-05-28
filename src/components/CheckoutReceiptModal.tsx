/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, Flame, ShieldCheck, Printer, Heart, Scissors } from 'lucide-react';
import { motion } from 'motion/react';
import { CartItem } from '../types';

interface CheckoutReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onClearCart: () => void;
}

export default function CheckoutReceiptModal({
  isOpen,
  onClose,
  cart,
  onClearCart,
}: CheckoutReceiptModalProps) {
  // Sound feed trigger
  React.useEffect(() => {
    if (isOpen) {
      try {
        // Play a high quality synth beep or drum hit using Web Audio API on receipt load!
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        
        // Double tone beep representing secure register print
        const playTone = (freq: number, start: number, duration: number) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, start);
          
          gain.gain.setValueAtTime(0.04, start);
          gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
          
          osc.start(start);
          osc.stop(start + duration);
        };
        
        const now = audioCtx.currentTime;
        playTone(520, now, 0.1);
        playTone(660, now + 0.12, 0.15);
      } catch (e) {
        // Web audio blocked by user context or not supported
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const orderId = `201-TXN-${Math.floor(100000 + Math.random() * 900000)}-SQUAD`;
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const grandTotal = subtotal + tax;
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const handleCloseReceipt = () => {
    onClearCart();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md overflow-y-auto">
      
      {/* Dynamic particles falling on background */}
      <div className="absolute inset-0 z-0 opacity-15 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-1/4 h-2 w-2 rounded-full bg-carolina animate-bounce"></div>
        <div className="absolute top-20 left-1/2 h-1 w-1 rounded-full bg-white animate-pulse"></div>
        <div className="absolute top-40 right-1/4 h-3 w-3 rounded-full bg-carolina animate-ping"></div>
      </div>

      <motion.div
        initial={{ scale: 0.9, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 30, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 180, damping: 20 }}
        className="relative w-full max-w-lg bg-white text-jetblack rounded-sm shadow-[0_20px_50px_rgba(107,174,214,0.3)] z-10 overflow-hidden font-mono border-t-[10px] border-carolina"
      >
        
        {/* Jagged paper style border header */}
        <div className="p-6 md:p-8 relative">
          
          {/* Close trigger top absolute */}
          <button
            onClick={handleCloseReceipt}
            className="absolute top-4 right-4 p-1 rounded-sm border border-jetblack/10 hover:border-jetblack hover:bg-jetblack/5 text-jetblack transition-colors"
            title="Complete Checkout"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Brand Ticket Header */}
          <div className="text-center pb-6 border-b border-dashed border-jetblack/20 flex flex-col items-center">
            {/* Crown Logo SVG badge */}
            <svg viewBox="0 0 100 100" className="h-14 w-14 text-jetblack mb-3" fill="none" stroke="currentColor" strokeWidth="4">
              <path d="M15 65 L28 35 L42 55 L58 55 L72 35 L85 65 Z" />
              <path d="M13 70 Q 50 78, 87 70" />
              <circle cx="28" cy="31" r="3.5" fill="currentColor" />
              <circle cx="72" cy="31" r="3.5" fill="currentColor" />
            </svg>

            <span className="font-athletic text-[42px] font-black italic tracking-widest text-jetblack py-0.5 leading-none">
              201 CULTURE
            </span>
            <span className="text-[10px] tracking-[0.2em] font-bold text-jetblack/60 uppercase">
              STREETWEAR • SPORTS • LEGACY
            </span>
            <span className="text-[9px] bg-jetblack text-white px-2 py-0.5 rounded-sm uppercase tracking-widest mt-2">
              STITCHING QUEUED (ONLINE SECURE)
            </span>
          </div>

          {/* Meta Order details */}
          <div className="py-4 space-y-1.5 text-xs text-jetblack/80 border-b border-dashed border-jetblack/20">
            <div className="flex justify-between">
              <span>TRANSACTION ID:</span>
              <span className="font-bold">{orderId}</span>
            </div>
            <div className="flex justify-between">
              <span>TIMESTAMP:</span>
              <span>{currentDate} (UTC)</span>
            </div>
            <div className="flex justify-between">
              <span>SECURE PROTOCOL:</span>
              <span>AES-256 MEMBER LOCK</span>
            </div>
            <div className="flex justify-between">
              <span>STORE HOST:</span>
              <span>201CULTURE.COM</span>
            </div>
          </div>

          {/* Receipt Line Items */}
          <div className="py-6 space-y-4 border-b border-dashed border-jetblack/20">
            <span className="text-[10px] font-bold block text-jetblack/50">PURCHASE SPECS:</span>
            
            {cart.map((item) => (
              <div key={item.id} className="text-xs space-y-1">
                <div className="flex justify-between font-bold">
                  <span>
                    {item.product.name} (x{item.quantity})
                  </span>
                  <span>${item.product.price * item.quantity}.00</span>
                </div>
                
                {/* Variant parameters */}
                <div className="pl-3 text-jetblack/75 text-[11px] leading-none space-y-0.5">
                  <div>Size Option: {item.selectedSize}</div>
                  <div>Color Option: {item.selectedColor.name}</div>
                  
                  {/* Custom configuration details */}
                  {(item.customName || item.customNumber) && (
                    <div className="border-l border-carolina/80 pl-2 mt-1 text-[10px] text-ellipsis">
                      <span className="font-bold">CUSTOM PRINT:</span> "{item.customName}" <br />
                      <span className="font-bold">JERSEY SQUAD NUMBER:</span> #{item.customNumber}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Calculation Pricing Board */}
          <div className="py-6 space-y-2 border-b border-dashed border-jetblack/20 text-xs">
            <div className="flex justify-between">
              <span>ITEMS SUB-TOTAL:</span>
              <span>${subtotal}.00</span>
            </div>
            <div className="flex justify-between">
              <span>LOCAL CITY TAX (8.0%):</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-carolina font-bold text-sm">
              <span>ESTIMATED DELIVERY RATE:</span>
              <span>FREE SQUAD SHIP</span>
            </div>
            
            <div className="h-2"></div>
            
            <div className="flex justify-between font-bold text-lg border-t border-jetblack pt-2">
              <span>GRAND TOTAL:</span>
              <span className="text-carolina">${grandTotal.toFixed(2)}</span>
            </div>
          </div>

          {/* Moving footer notes */}
          <div className="pt-6 text-center space-y-3">
            <p className="text-[10px] text-jetblack/60 flex items-center justify-center gap-1">
              <ShieldCheck className="h-4 w-4 text-carolina" />
              <span>STITCHING IN QUEUE. SHIPMENT UPDATES VIA EMAIL.</span>
            </p>
            
            <div className="relative border border-dashed border-jetblack/20 p-3 bg-neutral-50 rounded-sm">
              {/* Scissors icon cut lane mark */}
              <div className="absolute top-[-9px] left-4 bg-white px-2">
                <Scissors className="h-3 w-3 text-jetblack/40 rotate-[95deg]" />
              </div>
              <p className="text-[10px] leading-relaxed text-jetblack/80 font-bold">
                MEMBER CERTIFICATE FOR: <br />
                <span className="text-xs text-carolina uppercase tracking-widest font-extrabold">{cart[0]?.customName || '201 SQUAD PLAYER'}</span>
              </p>
              <p className="text-[9px] text-[#A6CCD1]/60 mt-1 uppercase font-semibold">
                This qualifies you for lifetime elite apparel releases and 201 drop discounts.
              </p>
            </div>

            <div className="flex items-center justify-center space-x-1.5 pt-2">
              <Heart className="h-4 w-4 text-carolina fill-carolina animate-pulse" />
              <span className="font-athletic text-2.5xl font-black italic tracking-wider leading-none text-jetblack">
                ONE CITY. ONE MOVEMENT. ONE 201.
              </span>
            </div>

            <div className="flex gap-2 pt-4">
              <button
                onClick={() => window.print()}
                className="flex-1 border border-jetblack hover:bg-jetblack hover:text-white transition-colors duration-200 py-2 rounded-sm text-xs font-bold uppercase flex items-center justify-center space-x-1"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>PRINT RECEIPT</span>
              </button>

              <button
                id="receipt-complete-btn"
                onClick={handleCloseReceipt}
                className="flex-1 bg-carolina hover:bg-[#528eb3] text-jetblack border border-[#528eb3] py-2 rounded-sm text-xs font-bold uppercase flex items-center justify-center space-x-1"
              >
                <span>SQUAD CONFIRMED</span>
              </button>
            </div>
          </div>

        </div>

        {/* Outer thermal striping decoration */}
        <div className="bg-jetblack text-white/40 text-[5px] tracking-widest text-center py-1 select-none font-mono">
          201 CULTURE SYS VERIFIED 2026 // ALL ASSETS INTELLECTUAL PROPERTY SQUAD // 201CULTURE.COM
        </div>

      </motion.div>
    </div>
  );
}
