/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Flame, ArrowRight, Compass } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onExploreClick: () => void;
}

export default function Hero({ onExploreClick }: HeroProps) {
  return (
    <section className="relative w-full overflow-hidden bg-jetblack border-b border-carolina/15 min-h-[85vh] flex items-center bg-grit">
      {/* City Skyline Masked Background */}
      <div className="absolute inset-0 z-0 select-none">
        <img
          src="https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&w=1920&q=80"
          alt="201 City Atmosphere"
          className="w-full h-full object-cover opacity-25 object-center mix-blend-screen filter grayscale contrast-125"
          referrerPolicy="no-referrer"
        />
        {/* Deep vignette gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-jetblack via-jetblack/60 to-jetblack"></div>
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-jetblack to-transparent"></div>
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-jetblack to-transparent"></div>
        
        {/* Technical grids overlay */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-jetblack to-transparent"></div>
      </div>

      {/* Main Grid Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 md:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Copy Area */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left">
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2.5 rounded-none border border-carolina/30 bg-carolina/5 px-4 py-2 shadow-[0_4px_12px_rgba(107,174,214,0.1)] animate-pulse"
            >
              <Flame className="h-4 w-4 text-carolina animate-bounce" />
              <span className="font-mono text-xs font-semibold tracking-widest text-[#B2DBF1] uppercase">
                THIS IS 201.
              </span>
            </motion.div>

            {/* Giants Branding Title */}
            <div className="relative font-bold select-none">
              <motion.h1
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-athletic text-[80px] md:text-[115px] leading-[0.8] tracking-tight italic text-white flex flex-col uppercase"
              >
                THIS IS
                <span className="text-stroke-carolina text-transparent text-[100px] md:text-[150px] leading-none">
                  201.
                </span>
              </motion.h1>
            </div>

            {/* Slogan Row - The Three Brand Pillars */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="border-l-4 border-carolina pl-6 py-2 my-4 space-y-2 text-left"
            >
              <p className="font-athletic text-2xl md:text-5xl font-extrabold italic uppercase text-white tracking-wider leading-none">
                Built on Family.
              </p>
              <p className="font-athletic text-2xl md:text-5xl font-extrabold italic uppercase text-silver/60 tracking-wider leading-none">
                Driven by Legacy.
              </p>
              <p className="font-athletic text-2xl md:text-5xl font-extrabold italic uppercase text-carolina tracking-wider leading-none">
                Focused on the Future.
              </p>
            </motion.div>

            {/* Powerful Description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="font-sans text-xs md:text-sm text-silver/60 max-w-lg leading-relaxed font-light"
            >
              Fusing premium heavyweight core apparel with modern athletic streetwear. We don't build seasonal hypes. We deliver limited premium drops that stay in your permanent rotation.
            </motion.p>

            {/* Call to Actions */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap items-center gap-4 pt-4 w-full sm:w-auto"
            >
              <button
                onClick={onExploreClick}
                className="group relative flex items-center justify-center space-x-3 bg-carolina hover:bg-[#5aa4cc] text-jetblack font-athletic text-2xl tracking-widest px-12 py-4 rounded-none font-extrabold transition-all duration-300 w-full sm:w-auto shadow-[0_4px_20px_rgba(107,174,214,0.3)] hover:shadow-[0_4px_24px_rgba(107,174,214,0.5)] border border-carolina cursor-pointer"
              >
                <span>SHOP NOW</span>
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
              </button>
            </motion.div>
          </div>

          {/* Aesthetic Mockup Highlight (Right Column) */}
          <div className="lg:col-span-5 hidden lg:flex relative items-center justify-center">
            {/* Floating Crown Badge */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="relative w-80 h-96 border border-carolina/20 bg-coal/80 rounded-sm p-4 flex flex-col justify-between shadow-[0_8px_32px_rgba(0,0,0,0.5)] backdrop-blur-sm overflow-hidden"
            >
              {/* Corner branding */}
              <div className="absolute top-2.5 left-2.5 font-mono text-[9px] text-carolina tracking-wider">ATHLETIC DEPT</div>
              <div className="absolute bottom-2.5 right-2.5 font-mono text-[9px] text-[#A6CCD1]/60 tracking-wider">FALL COLLECTION</div>
              
              {/* Street grain overlay accent */}
              <div className="absolute inset-0 bg-grit opacity-35 pointer-events-none"></div>

              {/* Header inside frame */}
              <div className="flex justify-between items-center border-b border-white/10 pb-2">
                <span className="font-athletic text-lg tracking-widest text-[#BBCAD0]">PREMIUM APPAREL</span>
                <span className="bg-carolina text-jetblack font-mono text-[9px] px-2 py-0.5 rounded-none font-extrabold leading-none uppercase">Est. 201</span>
              </div>

              {/* Central vector-like brand crown */}
              <div className="flex-1 flex flex-col items-center justify-center space-y-4">
                <div className="relative flex items-center justify-center h-36 w-36 rounded-full border-2 border-dashed border-carolina/50 bg-carolina/10 shadow-[0_0_24px_rgba(107,174,214,0.25),inset_0_0_24px_rgba(107,174,214,0.15)] hover:scale-105 transition-transform duration-500">
                  {/* Outer circle rings */}
                  <div className="absolute inset-1.5 rounded-full border border-carolina/10 border-dashed"></div>
                  
                  {/* Drawing Crown exactly like 'M' crown logo in bottom right of brand guide */}
                  <svg
                    viewBox="0 0 100 100"
                    className="h-20 w-20 text-carolina drop-shadow-[0_4px_12px_rgba(107,174,214,0.3)]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {/* Crown vector path like the brush/stroke crown in image */}
                    <path d="M15 65 L28 35 L42 55 L58 55 L72 35 L85 65 Z" />
                    {/* Crown bottom base curve */}
                    <path d="M13 70 Q 50 78, 87 70" />
                    <path d="M22 75 Q 50 82, 78 75" />
                    {/* Small dots on peaks */}
                    <circle cx="28" cy="31" r="2.5" fill="currentColor" />
                    <circle cx="50" cy="46" r="2" fill="currentColor" />
                    <circle cx="72" cy="31" r="2.5" fill="currentColor" />
                  </svg>
                  
                  {/* Circular text labels */}
                  <div className="absolute font-mono text-[5.5px] text-[#A2CBDC] tracking-[0.3em] uppercase leading-none text-center">
                    STREETWEAR • SPORTS
                  </div>
                </div>

                <div className="text-center">
                  <h3 className="font-brush text-2xl text-white tracking-widest">SIGNATURE CREST</h3>
                  <p className="font-mono text-[10px] text-silver/60">SEAL OF URBAN LEGACY</p>
                </div>
              </div>

              {/* Card Footer branding */}
              <div className="border-t border-white/10 pt-2 flex justify-between items-center font-mono text-[9px] text-silver/50">
                <span>BUILT ON FAMILY</span>
                <span className="text-carolina font-bold uppercase tracking-wider">DRIVEN BY LEGACY</span>
              </div>
            </motion.div>

            {/* Circular splash backdrop behind frame */}
            <div className="absolute -z-10 h-64 w-64 rounded-full bg-carolina/10 blur-[90px] pointer-events-none"></div>
          </div>

        </div>
      </div>
    </section>
  );
}
