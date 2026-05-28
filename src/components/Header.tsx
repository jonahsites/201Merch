/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShoppingBag, X, Trash2, ShieldCheck, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';

interface HeaderProps {
  cart: CartItem[];
  onRemoveFromCart: (cartItemId: string) => void;
  onUpdateQuantity: (cartItemId: string, newQty: number) => void;
  onOpenCheckout: () => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Header({
  cart,
  onRemoveFromCart,
  onUpdateQuantity,
  onOpenCheckout,
  activeSection,
  setActiveSection,
}: HeaderProps) {
  const [isCartOpen, setIsCartOpen] = React.useState(false);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const navItems = [
    { label: 'STREET WEAR', value: 'catalog' },
    { label: 'OUR STORY', value: 'heritage' },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-carolina/20 bg-jetblack/90 backdrop-blur-md">
        <div id="nav-container" className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
          {/* Logo Brand Group */}
          <div 
            className="flex cursor-pointer items-center space-x-2"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            {/* Minimalist athletic logo icon */}
            <div className="relative flex h-10 w-10 items-center justify-center rounded-sm bg-carolina/10 border border-carolina text-white font-athletic text-2xl font-bold italic tracking-tighter">
              201
              <div className="absolute -top-1.5 -right-1 text-[8px] text-carolina font-sans">★</div>
            </div>
            <div className="flex flex-col">
              <span className="font-athletic text-2xl font-bold tracking-widest text-white leading-none">
                201 <span className="font-brush text-carolina text-lg font-normal">CULTURE</span>
              </span>
              <span className="font-mono text-[9px] tracking-widest text-silver/60 uppercase">
                Est. 201 • STREETWEAR
              </span>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.value}
                id={`nav-${item.value}`}
                onClick={() => {
                  setActiveSection(item.value);
                  const el = document.getElementById(item.value);
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className={`relative font-athletic text-xl tracking-widest uppercase transition-colors duration-200 py-1 ${
                  activeSection === item.value 
                    ? 'text-carolina' 
                    : 'text-silver hover:text-white'
                }`}
              >
                {item.label}
                {activeSection === item.value && (
                  <motion.div 
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 h-0.5 w-full bg-carolina"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Cart Icon & Actions */}
          <div className="flex items-center space-x-4">
            <button
              id="open-cart-btn"
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-sm border border-silver/10 bg-coal hover:border-carolina/40 hover:bg-carolina/5 transition-all text-white"
              aria-label="Toggle Shopping Cart"
            >
              <ShoppingBag className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-carolina font-athletic text-xs font-bold text-jetblack border border-jetblack animate-pulse">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Cart Sidebar Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-jetblack border-l border-carolina/20 p-6 shadow-2xl flex flex-col h-full bg-grit"
            >
              <div className="flex items-center justify-between border-b border-silver/10 pb-4 mb-6">
                <div className="flex items-center space-x-2">
                  <Flame className="h-5 w-5 text-carolina" />
                  <span className="font-athletic text-2xl font-bold tracking-widest">
                    YOUR MOVEMENT LIST <span className="font-mono text-sm text-silver/50 font-normal">({totalItems})</span>
                  </span>
                </div>
                <button
                  id="close-cart-btn"
                  onClick={() => setIsCartOpen(false)}
                  className="p-1 rounded-sm border border-silver/15 bg-coal hover:text-carolina transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto space-y-4 pr-1">
                {cart.length === 0 ? (
                  <div className="flex h-64 flex-col items-center justify-center text-center space-y-4">
                    <div className="rounded-full bg-coal/80 p-4 border border-silver/5">
                      <ShoppingBag className="h-8 w-8 text-silver/30" />
                    </div>
                    <div>
                      <p className="font-athletic text-xl text-white tracking-wider">YOUR BAG IS EMPTY</p>
                      <p className="font-sans text-xs text-silver/60 max-w-[240px] mt-1">
                        Grab customized jersey armor or street fits to represent the 201.
                      </p>
                    </div>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="px-6 py-2 border border-carolina text-carolina font-athletic text-lg tracking-widest hover:bg-carolina hover:text-jetblack transition-all duration-300 rounded-sm"
                    >
                      BROWSE THE LINEUp
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.id}
                      className="relative flex space-x-4 border border-silver/10 bg-coal/60 p-3 rounded-sm hover:border-carolina/30 transition-colors"
                    >
                      {/* Product Image Panel */}
                      <div className="relative h-20 w-20 flex-shrink-0 bg-jetblack border border-silver/15 overflow-hidden rounded-sm">
                        {item.product.id === 'jersey-201' ? (
                          // Custom mini graphic representing customized jersey
                          <div className="w-full h-full flex flex-col items-center justify-center bg-[#0d0d0d] relative font-athletic">
                            {/* Rib stripe */}
                            <div className="absolute top-0 inset-x-0 h-1 bg-carolina"></div>
                            <span className="text-[10px] text-silver/50 tracking-widest">JERSEY</span>
                            <span className="text-xl text-carolina leading-none font-bold italic tracking-tighter mt-1">{item.customNumber || '201'}</span>
                            <span className="text-[9px] text-white leading-none font-sans font-semibold uppercase max-w-[64px] truncate">{item.customName || 'CULTURE'}</span>
                          </div>
                        ) : (
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="h-full w-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        )}
                      </div>

                      {/* Detail Column */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="font-athletic text-lg font-bold leading-none tracking-wide text-white uppercase truncate pr-5">
                            {item.product.name}
                          </h4>
                          <span className="font-sans text-xs text-silver/60">
                            Size: {item.selectedSize} • Color: {item.selectedColor.name}
                          </span>
                          
                          {/* If custom jersey details are available */}
                          {(item.customName || item.customNumber) && (
                            <div className="mt-1 bg-carolina/10 border border-carolina/20 rounded-xs px-2 py-0.5 inline-flex flex-col">
                              <span className="font-mono text-[9px] text-carolina uppercase font-semibold leading-none">
                                CUSTOM: "{item.customName}" • #{item.customNumber}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Interactive Quantity row */}
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center space-x-2 border border-silver/10 rounded-xs overflow-hidden bg-jetblack">
                            <button
                              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                              className="px-2 py-0.5 hover:bg-silver/10 text-silver font-sans text-xs"
                            >
                              -
                            </button>
                            <span className="px-1 text-xs font-mono font-semibold">{item.quantity}</span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                              className="px-2 py-0.5 hover:bg-silver/10 text-silver font-sans text-xs"
                            >
                              +
                            </button>
                          </div>
                          <span className="font-mono text-sm text-carolina font-semibold">
                            ${item.product.price * item.quantity}
                          </span>
                        </div>
                      </div>

                      {/* Delete Absolute Button */}
                      <button
                        onClick={() => onRemoveFromCart(item.id)}
                        className="absolute top-2 right-2 p-1 text-silver/40 hover:text-red-400 transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Checkout Controls */}
              {cart.length > 0 && (
                <div className="border-t border-silver/10 pt-4 mt-6 space-y-4">
                  <div className="flex items-center justify-between font-athletic text-2xl tracking-wider">
                    <span>SUBTOTAL:</span>
                    <span className="text-carolina font-mono">${totalPrice}</span>
                  </div>

                  <p className="font-sans text-[11px] text-silver/50 flex items-center gap-1.5 bg-coal p-2.5 border border-silver/5 rounded-sm">
                    <ShieldCheck className="h-4 w-4 text-carolina flex-shrink-0" />
                    Calculated standard rates and local city delivery applied at checkout. Fully secure token checkout.
                  </p>

                  <button
                    id="trigger-order-btn"
                    onClick={() => {
                      setIsCartOpen(false);
                      onOpenCheckout();
                    }}
                    className="w-full bg-carolina hover:bg-carolina/90 text-jetblack font-athletic text-2xl tracking-widest py-3 transition-colors duration-300 rounded-sm font-bold flex items-center justify-center space-x-2"
                  >
                    <span>EXECUTE THE ORDER</span>
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
