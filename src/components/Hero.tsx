/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Flame, ArrowRight, Compass, ShieldAlert } from 'lucide-react';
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
          src="/src/assets/images/skyline_hero_1779897436522.png"
          alt="201 City Skyline Background"
          className="w-full h-full object-cover opacity-35 object-center mix-blend-screen filter grayscale contrast-125"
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
              className="inline-flex items-center space-x-2.5 rounded-none border-l-2 border-y border-r border-carolina bg-carolina/5 px-4 py-2 shadow-[0_4px_12px_rgba(107,174,214,0.15)]"
            >
              <Flame className="h-4 w-4 text-carolina animate-pulse" />
              <span className="font-mono text-xs font-semibold tracking-widest text-[#B2DBF1] uppercase">
                ONE CITY. ONE MOVEMENT. ONE 201.
              </span>
            </motion.div>

            {/* Giants Branding Title */}
            <div className="relative font-bold select-none">
              <motion.h1
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-athletic text-[110px] md:text-[180px] leading-[0.8] tracking-tighter italic text-white text-stroke-carolina flex flex-col uppercase"
              >
                201
                <span className="absolute -bottom-2 md:-bottom-4 left-6 md:left-14 font-brush text-5xl md:text-8xl tracking-normal text-white text-stroke-black drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] filter rotate-[-3deg] uppercase">
                  CULTURE
                </span>
              </motion.h1>
            </div>

            {/* Slogan Row */}
            <div className="h-4"></div> {/* spacer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] md:text-xs text-silver/70 font-medium tracking-[0.25em] uppercase"
            >
              <span>STREETWEAR</span>
              <span className="text-carolina font-sans">•</span>
              <span>SPORTS</span>
              <span className="text-carolina font-sans">•</span>
              <span>LEGACY</span>
            </motion.div>

            {/* Powerful Description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="font-sans text-base md:text-lg text-silver/80 max-w-xl leading-relaxed font-light"
            >
              Built different, destined for more. We fuse premium industrial-weight garments with raw urban sports heritage. Formulated for athletes, tailored for the street layout.
            </motion.p>

            {/* Slogan Quote Accent */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="border-l-2 border-carolina pl-4 py-1 bg-carolina/5 max-w-md"
            >
              <p className="font-athletic text-lg italic uppercase text-white tracking-widest leading-none">
                "BUILT DIFFERENT. DESTINED FOR MORE. THIS IS 201."
              </p>
            </motion.div>

            {/* Call to Actions */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-wrap items-center gap-4 pt-4 w-full sm:w-auto"
            >
              <button
                onClick={onExploreClick}
                className="group relative flex items-center justify-center space-x-3 bg-carolina hover:bg-[#5aa4cc] text-jetblack font-athletic text-2xl tracking-widest px-10 py-4 rounded-sm font-bold transition-all duration-300 w-full sm:w-auto shadow-[0_4px_20px_rgba(107,174,214,0.3)] hover:shadow-[0_4px_24px_rgba(107,174,214,0.5)]"
              >
                <Compass className="h-5 w-5 animate-spin-slow" />
                <span>EXPLORE STORE</span>
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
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
              {/* Corner brackets */}
              <div className="absolute top-2 left-2 font-mono text-[9px] text-carolina">FRAME 01</div>
              <div className="absolute bottom-2 right-2 font-mono text-[9px] text-[#A6CCD1]/40">CULTURE ENG</div>
              
              {/* Street grid overlay accent */}
              <div className="absolute inset-0 bg-grit opacity-40 pointer-events-none"></div>

              {/* Header inside frame */}
              <div className="flex justify-between items-center border-b border-silver/10 pb-2">
                <span className="font-athletic text-xl tracking-widest text-[#BBCAD0]">OFFICIAL ARMOR</span>
                <span className="bg-carolina text-jetblack font-mono text-[9px] px-1.5 py-0.5 rounded-xs font-bold leading-none uppercase">Est. 201</span>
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

              {/* Card Footer coordinates */}
              <div className="border-t border-silver/10 pt-2 flex justify-between items-center font-mono text-[9px] text-silver/40">
                <span>COORD: 201 EST REG 99</span>
                <span className="text-carolina">● ACTIVE MEMBER</span>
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
