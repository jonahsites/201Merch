/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShoppingCart, Check, Tag, Disc, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, CartItem } from '../types';

interface ProductCardProps {
  key?: string;
  product: Product;
  onAddToCart: (customItem: Omit<CartItem, 'id' | 'quantity'>) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps): React.JSX.Element {
  const [selectedSize, setSelectedSize] = React.useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = React.useState(product.colors[0]);
  const [hasAdded, setHasAdded] = React.useState(false);
  const [showDetails, setShowDetails] = React.useState(false);
  const [activeImage, setActiveImage] = React.useState(product.image);
  const [showSizeGuide, setShowSizeGuide] = React.useState(false);

  React.useEffect(() => {
    setActiveImage(product.image);
  }, [product.image]);

  const handleQuickAdd = () => {
    onAddToCart({
      product,
      selectedSize,
      selectedColor,
    });
    setHasAdded(true);
    setTimeout(() => setHasAdded(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative bg-[#0f0f0f] border border-silver/10 rounded-sm overflow-hidden flex flex-col justify-between hover:border-carolina/40 transition-all duration-300 shadow-[0_4px_16px_rgba(0,0,0,0.5)]"
    >
      
      {/* Dynamic ribbon info or customizable tag */}
      <div className="absolute top-3 left-3 z-15 flex flex-col gap-1.5 items-start">
        {product.isCustomizable ? (
          <span className="bg-carolina text-jetblack font-mono text-[9px] font-bold px-2.5 py-0.5 tracking-wider uppercase rounded-xs">
            ★ DYNAMIC ARMOR
          </span>
        ) : (
          <span className="bg-coal text-silver border border-silver/20 font-mono text-[9px] font-bold px-2 py-0.5 tracking-wider uppercase rounded-xs">
            LIMITED SQUAD SECT
          </span>
        )}
      </div>

      {/* Product Image Stage */}
      <div className="relative aspect-square w-full overflow-hidden bg-jetblack border-b border-silver/15">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeImage}
            initial={{ opacity: 0.8 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.8 }}
            transition={{ duration: 0.2 }}
            src={activeImage}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter contrast-[1.02]"
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>
        
        {/* Shadow Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10 opacity-60 pointer-events-none"></div>

        {/* Thumbnail Selector Overlay */}
        {product.images && product.images.length > 0 && (
          <div className="absolute top-3 right-3 z-10 flex flex-col gap-1.5 bg-black/40 p-1.5 backdrop-blur-md border border-white/5 rounded-xs">
            {product.images.map((imgUrl, idx) => (
              <button
                key={idx}
                onMouseEnter={() => setActiveImage(imgUrl)}
                onClick={() => setActiveImage(imgUrl)}
                className={`h-11 w-11 rounded-none overflow-hidden border transition-all duration-200 cursor-pointer ${
                  activeImage === imgUrl 
                    ? 'border-carolina scale-105 shadow-[0_0_8px_rgba(107,174,214,0.4)]' 
                    : 'border-white/20 hover:border-white/50 opacity-70 hover:opacity-100'
                }`}
              >
                <img src={imgUrl} alt="Thumbnail angle" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        )}
        
        {/* Quick View absolute overlay triggers */}
        <div className="absolute bottom-3 left-3 flex space-x-1.5 opacity-90 transition-opacity duration-300">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className={`p-2 border rounded-xs transition-colors cursor-pointer ${
              showDetails ? 'bg-carolina border-carolina text-jetblack' : 'bg-coal/80 border-silver/15 text-white hover:text-carolina'
            }`}
            title="Item Details"
          >
            <Info className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Product Information Base */}
      <div className="p-5 flex-1 flex flex-col justify-between relative bg-grit">
        <div>
          {/* Header row */}
          <div className="flex items-start justify-between">
            <span className="font-mono text-[10px] tracking-widest text-[#B2DBF1] uppercase font-bold">
              {product.collection} Collection
            </span>
            <div className="flex items-center text-carolina font-mono text-sm font-semibold">
              <Tag className="h-3.5 w-3.5 mr-1" />
              <span>${product.price}</span>
            </div>
          </div>

          <h3 className="font-athletic text-2xl font-bold tracking-wider text-white uppercase mt-1 leading-none group-hover:text-carolina/90 transition-colors">
            {product.name}
          </h3>
          <p className="font-sans text-[11px] text-silver/60 mt-1 line-clamp-2">
            {product.tagline}
          </p>

          {/* Details toggle board */}
          <AnimatePresence>
            {showDetails && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden mt-3 border-t border-silver/10 pt-3 space-y-3"
              >
                {/* Full Description sentence */}
                <p className="font-sans text-[11px] text-silver/90 leading-relaxed">
                  {product.description}
                </p>

                {/* Fit Advice & Fabric weight */}
                {product.modelInfo && (
                  <div className="bg-coal/40 border border-white/5 p-2 rounded-xs">
                    <span className="font-mono text-[9px] text-[#A6CCD1]/70 block font-bold uppercase">FIT PROFILE:</span>
                    <p className="font-sans text-[10px] text-carolina font-light">{product.modelInfo}</p>
                  </div>
                )}

                {/* Sizing grid toggle */}
                <div className="pt-1">
                  <button
                    onClick={() => setShowSizeGuide(!showSizeGuide)}
                    className="font-mono text-[9px] text-carolina hover:text-[#5aa4cc] underline underline-offset-2 transition-colors cursor-pointer uppercase block"
                  >
                    {showSizeGuide ? '✕ CLOSE SIZE GUIDE' : '✦ VIEW SIZING MEASUREMENTS'}
                  </button>

                  <AnimatePresence>
                    {showSizeGuide && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden mt-2 border border-silver/10 bg-[#080808] p-2 rounded-xs"
                      >
                        <table className="w-full text-[9px] font-mono text-silver">
                          <thead>
                            <tr className="border-b border-silver/10 text-carolina">
                              <th className="py-1 text-left">SIZE</th>
                              <th className="py-1 text-center">CHEST (IN)</th>
                              <th className="py-1 text-center">LENGTH (IN)</th>
                            </tr>
                          </thead>
                          <tbody>
                            {[
                              { s: 'S', c: '36-38', l: '27' },
                              { s: 'M', c: '38-40', l: '28' },
                              { s: 'L', c: '41-43', l: '29' },
                              { s: 'XL', c: '44-46', l: '30' },
                              { s: 'XXL', c: '47-49', l: '31' }
                            ].map((row) => (
                              <tr key={row.s} className="border-b border-white/5 hover:bg-white/5">
                                <td className="py-1 text-left font-bold text-white">{row.s}</td>
                                <td className="py-1 text-center">{row.c}</td>
                                <td className="py-1 text-center">{row.l}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div>
                  <span className="font-mono text-[9px] text-[#A6CCD1]/70 block mb-1 font-bold uppercase">ARMOR SPECS:</span>
                  <ul className="space-y-1">
                    {product.details.map((detail, index) => (
                      <li key={index} className="font-sans text-[10px] text-silver/70 flex items-center">
                        <Disc className="h-1.5 w-1.5 text-carolina mr-1.5 flex-shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Custom Actions (Size selection direct) */}
        {!product.isCustomizable && (
          <div className="mt-5 space-y-3">
            {/* Sizes */}
            <div className="space-y-1">
              <span className="font-mono text-[9px] text-[#A6CCD1]/40 block uppercase">SELECT SIZE</span>
              <div className="flex gap-1">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`h-7 px-2 border rounded-xs font-athletic text-sm tracking-wider transition-all flex items-center justify-center ${
                      selectedSize === sz 
                        ? 'border-carolina bg-carolina/10 text-carolina font-bold' 
                        : 'border-silver/10 text-silver hover:border-silver/20 hover:text-white'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick action button */}
            <button
              onClick={handleQuickAdd}
              disabled={hasAdded}
              className={`w-full font-athletic text-xl tracking-widest py-2 rounded-sm font-bold transition-all duration-300 flex items-center justify-center space-x-1.5 ${
                hasAdded 
                  ? 'bg-green-500 text-jetblack shadow-[0_4px_12px_rgba(34,197,94,0.3)]' 
                  : 'bg-coal hover:bg-carolina hover:text-jetblack text-white border border-silver/10 hover:border-carolina'
              }`}
            >
              <AnimatePresence mode="wait">
                {hasAdded ? (
                  <motion.div
                    key="added"
                    initial={{ y: 3, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -3, opacity: 0 }}
                    className="flex items-center space-x-1"
                  >
                    <Check className="h-4 w-4" />
                    <span>ADDED</span>
                  </motion.div>
                ) : (
                  <motion.div
                    key="normal"
                    initial={{ y: 3, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -3, opacity: 0 }}
                    className="flex items-center space-x-1"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    <span>ADD TO BAG</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        )}

        {/* If customizable - navigate selector */}
        {product.isCustomizable && (
          <div className="mt-5 pt-3 border-t border-silver/5">
            <button
              onClick={() => {
                const el = document.getElementById('customizer');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full bg-[#152e3c] hover:bg-carolina border border-carolina/30 text-carolina hover:text-jetblack font-athletic text-xl tracking-widest py-2 rounded-sm font-bold transition-all duration-300 flex items-center justify-center space-x-1.5"
            >
              <span>ENTER THE DESIGN LAB</span>
            </button>
          </div>
        )}

      </div>
    </motion.div>
  );
}
