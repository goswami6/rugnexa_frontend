import React from 'react'

import { motion } from "framer-motion";
import ImageWithText from '../Home/ImageWithText';
import MeetTheOwner from '../Home/MeetTheOwner';
import ValuesSection from './ValuesSection';
import ServicesSection from './Service';
import TestimonialSlider from '../Home/TestimonialSlider';
import GallerySection from '../Home/BrandGallery';
import ProcessSection from './ProcessSection';
import VisitShowroomBanner from '../Home/VisitShowroomBanner';

export default function About() {
  return (
   <>
    <section
      className="w-full py-24 px-6 md:px-20 bg-cover bg-center relative overflow-hidden"
      style={{
        backgroundImage:
          "url('https://americanorientalrug.com/cdn/shop/files/A18740_20aor.jpg?v=1711960683')",
      }}
    >
      {/* Soft Overlay */}
      <div className="absolute inset-0 bg-[#F4F1EE]/30 backdrop-blur-[2px]"></div>

      {/* BG Zoom Animation */}
      <motion.div
        initial={{ scale: 1 }}
        
        transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://americanorientalrug.com/cdn/shop/files/A18740_20aor.jpg?v=1711960683')",
          opacity: 0.3,
        }}
      ></motion.div>

      {/* Content */}
      <motion.div
        className="relative max-w-5xl mx-auto text-left"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-[#2A3B3C] leading-tight drop-shadow-lg">
          Crafted by Tradition. <br /> Designed for Modern Homes.
        </h1>

        <p className="mt-6 text-lg text-[#2A3B3C]/90 leading-relaxed drop-shadow-md">
          At <span className="font-semibold text-[#A67C52]">RUGNEXA</span>, we create
          timeless hand-knotted and woven rugs that bring warmth, heritage, and
          character into your home. Every rug is a piece of art — crafted with
          passion, patience, and centuries-old weaving mastery.
        </p>
      </motion.div>
    </section>
    
  
    <MeetTheOwner />
    <ValuesSection />
    <ServicesSection />
    <TestimonialSlider />
   <ProcessSection />
    <section className="w-full py-20 bg-[#2A3B3C] relative overflow-hidden">
  
  {/* LIGHT TEXTURE BACKGROUND */}
  <div
    className="absolute inset-0 opacity-10 bg-cover bg-center"
    style={{
      backgroundImage:
        "url('https://images.unsplash.com/photo-1594041680534-e8c8c48e1efb?auto=format&fit=crop&w=1200&q=80')",
    }}
  ></div>

  <div className="relative max-w-[900px] mx-auto px-6 text-center">

    {/* HEADING */}
    <h2 className="text-4xl md:text-5xl font-bold text-cream mb-4 tracking-wide">
      Sign up for Free Shipping HERE!
    </h2>

    {/* SUBTEXT */}
    <p className="text-cream/80 text-lg mb-10">
      Plus... get sneak peeks and first chances at purchasing our rugs!
    </p>

    {/* FORM */}
    <form className="flex flex-col md:flex-row items-center justify-center gap-4 max-w-xl mx-auto">
      
      {/* INPUT FIELD */}
      <div className="relative w-full">
        <input
          type="email"
          placeholder="Email Address"
          className="w-full px-5 py-3 rounded-full bg-white text-charcoal shadow-md border border-transparent focus:outline-none focus:border-burnt"
        />
      </div>

      {/* SUBMIT BUTTON */}
      <button
        type="submit"
        className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-burnt text-cream font-semibold shadow-md hover:bg-terracotta transition"
      >
        Subscribe
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5"
          fill="currentColor"
          viewBox="0 0 14 10"
        >
          <path
            fillRule="evenodd"
            d="M8.537.808a.5.5 0 0 1 .817-.162l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 1 1-.708-.708L11.793 5.5H1a.5.5 0 0 1 0-1h10.793L8.646 1.354a.5.5 0 0 1-.109-.546"
            clipRule="evenodd"
          />
        </svg>
      </button>

    </form>

  </div>
</section>
<VisitShowroomBanner />
   
   </>
  );
}
