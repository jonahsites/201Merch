/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Users, Shield, Trophy, Handshake, Flame, Quote, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_PILLARS, CUSTOMER_REVIEWS } from '../data';

export default function BrandHeritage() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users': return <Users className="h-6 w-6 text-carolina group-hover:text-jetblack transition-colors" />;
      case 'Shield': return <Shield className="h-6 w-6 text-carolina group-hover:text-jetblack transition-colors" />;
      case 'Trophy': return <Trophy className="h-6 w-6 text-carolina group-hover:text-jetblack transition-colors" />;
      case 'Handshake': return <Handshake className="h-6 w-6 text-carolina group-hover:text-jetblack transition-colors" />;
      case 'Flame': return <Flame className="h-6 w-6 text-carolina group-hover:text-jetblack transition-colors" />;
      default: return <Users className="h-6 w-6 text-carolina group-hover:text-jetblack transition-colors" />;
    }
  };

  return (
    <section id="heritage" className="py-20 bg-jetblack relative border-b border-carolina/10 overflow-hidden bg-grit">
      
      {/* City stencil watermarks */}
      <div className="absolute left-6 bottom-12 rotate-[-90deg] origin-left text-[90px] font-athletic tracking-widest text-[#151515] select-none uppercase pointer-events-none leading-none">
        FOR THE STREETS
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-8 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="text-center mb-16 border-b border-white/5 pb-8 max-w-3xl mx-auto">
          <span className="font-mono text-xs font-bold tracking-widest text-carolina uppercase">
            STREETWEAR • SPORTS • LEGACY
          </span>
          <h2 className="font-athletic text-5xl md:text-7xl font-bold tracking-tight uppercase text-white mt-1 leading-none italic">
            OUR BRAND <span className="text-stroke-carolina text-transparent">VALUES</span>
          </h2>
          <p className="font-sans text-sm text-silver/60 mt-3">
            Destined for more. 201 CULTURE is structured on five core concepts, guiding our athletic performance cuts and cultural street releases.
          </p>
        </div>

        {/* PILLARS BENTO ROW */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-20">
          {BRAND_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="group relative bg-[#0f0f0f] border border-silver/10 hover:border-carolina/30 rounded-sm p-6 overflow-hidden flex flex-col justify-between aspect-[3/4] hover:shadow-[0_4px_24px_rgba(107,174,214,0.1)] transition-all duration-300"
            >
              {/* Backside watermark background term */}
              <div className="absolute right-[-10px] bottom-[-10px] text-[64px] font-athletic font-black select-none text-[#141414] tracking-tighter uppercase group-hover:text-carolina/5 group-hover:scale-105 transition-all duration-300 pointer-events-none leading-none">
                {pillar.bgQuote}
              </div>

              {/* Top Row Icon badge */}
              <div className="relative z-10 h-12 w-12 rounded-none border border-carolina/40 bg-carolina/10 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-carolina group-hover:border-carolina shadow-[0_4px_12px_rgba(107,174,214,0.15)] group-hover:shadow-[0_4px_16px_rgba(107,174,214,0.4)]">
                {getIcon(pillar.icon)}
              </div>

              {/* Context */}
              <div className="relative z-10 space-y-2 mt-8">
                <h3 className="font-athletic text-2.5xl font-black tracking-widest text-[#B2DBF1] uppercase group-hover:text-carolina transition-colors">
                  {pillar.title}
                </h3>
                <p className="font-sans text-xs text-silver/75 leading-relaxed font-light">
                  {pillar.description}
                </p>
              </div>

              {/* Minimalist index coordinate footer */}
              <div className="relative z-10 border-t border-silver/5 pt-2 flex justify-between items-center font-mono text-[8px] text-silver/30">
                <span>PILLAR CO 0{idx + 1}</span>
                <span className="text-carolina opacity-0 group-hover:opacity-100 transition-opacity">● TRUE CORE</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* HERITAGE BI-SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20 bg-coal/40 border border-silver/10 rounded-sm p-6 md:p-12">
          
          {/* Narrative text block */}
          <div className="space-y-6 text-left">
            <span className="font-mono text-xs font-extrabold tracking-widest text-[#B2DBF1] bg-gradient-to-r from-carolina/25 via-carolina/10 to-transparent border-l-4 border-carolina pl-3 pr-4 py-1.5 uppercase rounded-none shadow-[0_2px_8px_rgba(107,174,214,0.1)]">
              FROM OUR CITY. FOR THE CULTURE.
            </span>
            <h3 className="font-athletic text-4xl md:text-5xl font-extrabold italic text-white uppercase leading-none">
              WHO WE ARE & WHAT WE REPRESENT
            </h3>
            <p className="font-sans text-sm text-silver/80 leading-relaxed font-light">
              Born from asphalt courts, concrete sketchboards, and dark rainy avenues. 201 CULTURE represents the community that doesn’t wait for access—we built the platform ourselves.
            </p>
            <p className="font-sans text-sm text-silver/70 leading-relaxed font-light">
              We started by hand-printing team jerseys in a basement in the 201 area. Today, we supply premium apparel designed for long days at the skateparks, intense matches under urban court floodlights, and everyday street lifestyles.
            </p>

            <blockquote className="border-l-2 border-carolina bg-jetblack p-4 italic text-silver/95 font-sans text-xs rounded-sm relative">
              <Quote className="absolute top-2 right-2 h-6 w-6 text-carolina/10" />
              "The 201 movement isn't branded by catalogs. It's built in the city streets, on the playground courts, and across the community that refuses to back down."
              <cite className="block font-mono text-[10px] text-carolina mt-2 not-italic font-bold uppercase tracking-wider">— FOUNDING TEAM & LEAGUE REPRESENTATIVES</cite>
            </blockquote>
          </div>

          {/* Graphical/Aesthetic showcase */}
          <div className="relative h-96 bg-jetblack border border-silver/15 overflow-hidden flex items-center justify-center rounded-sm">
            {/* Dark background graphic */}
            <img
              src="https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&w=800&q=80"
              alt="Street sports aesthetic backdrop"
              className="absolute inset-0 w-full h-full object-cover opacity-15 filter grayscale contrast-125"
              referrerPolicy="no-referrer"
            />
            
            {/* Centered big metallic seal logo */}
            <div className="relative z-10 text-center flex flex-col items-center">
              <div className="h-32 w-32 rounded-full border-2 border-double border-carolina/40 bg-coal p-1.5 flex items-center justify-center shadow-[0_0_30px_rgba(107,174,214,0.15)] mb-4">
                <svg viewBox="0 0 100 100" className="h-16 w-16 text-carolina" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M15 65 L28 35 L42 55 L58 55 L72 35 L85 65 Z" />
                  <path d="M13 70 Q 50 78, 87 70" />
                  <circle cx="28" cy="31" r="3" fill="currentColor" />
                  <circle cx="72" cy="31" r="3" fill="currentColor" />
                </svg>
              </div>

              <span className="font-extrabold font-athletic text-4xl text-white text-stroke-carolina tracking-widest leading-none">
                THIS IS 201.
              </span>
              <span className="font-brush text-xl text-carolina -mt-2.5">ATHLETIC DEPT</span>
              <span className="font-mono text-[9px] text-silver/40 tracking-widest uppercase mt-2">© 2026 ORIGINAL HOOD WEAR</span>
            </div>

            {/* Corner Tech labels */}
            <div className="absolute top-3 left-4 font-mono text-[9px] text-silver/30">DIVISION 201</div>
            <div className="absolute bottom-3 right-4 font-mono text-[9px] text-carolina uppercase font-semibold">BUILT ON FAMILY</div>
          </div>

        </div>

        {/* TESTIMONIAL REVIEWS SLIDER */}
        <div className="border-t border-white/5 pt-16">
          <div className="text-center mb-10">
            <span className="font-mono text-xs text-carolina tracking-widest uppercase font-bold">CUSTOMER REVIEWS</span>
            <h3 className="font-athletic text-3xl md:text-5xl font-bold uppercase text-white mt-1 leading-none tracking-wide">
              CUSTOMER TESTIMONIALS
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CUSTOMER_REVIEWS.map((rev) => (
              <div
                key={rev.id}
                className="bg-[#0f0f0f] border border-silver/10 rounded-sm p-6 relative hover:border-carolina/30 transition-colors flex flex-col justify-between"
              >
                {/* Score rating stars */}
                <div className="flex items-center space-x-1 text-carolina mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                  <span className="font-mono text-xs text-silver/60 ml-2">{rev.rating}</span>
                </div>

                <p className="font-sans text-xs text-silver/80 italic leading-relaxed font-light mb-6">
                  "{rev.comment}"
                </p>

                {/* Profile row */}
                <div className="flex items-center space-x-3 border-t border-silver/5 pt-4 mt-auto">
                  <img
                    src={rev.avatar}
                    alt={rev.author}
                    className="h-9 w-9 rounded-full object-cover border border-carolina/30"
                    referrerPolicy="no-referrer"
                  />
                  <div className="text-left leading-none">
                    <span className="font-athletic text-lg font-bold text-white tracking-wide uppercase block">
                      {rev.author}
                    </span>
                    <span className="font-mono text-[9px] text-silver/40 tracking-widest mt-0.5 block">
                      VERIFIED RECRUIT - {rev.date}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
