import React from 'react'

const MadeToOrder = () => {
  return (
    <>
    <section className="w-full bg-[#F4F1EE] py-24 px-6 md:px-20">
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">

    {/* LEFT TEXT */}
    <div>
      <h2 className="text-4xl md:text-5xl font-bold text-[#2A3B3C] leading-tight">
        Made To Order Rugs,  
        <span className="text-[#B66A4E]"> Crafted Just For You.</span>
      </h2>

      <p className="mt-6 text-lg text-[#2A3B3C]/80 leading-relaxed">
        Your home is unique — your rug should be too.  
        Choose your size, colors, weave, and design.  
        Our artisans bring your vision to life with precise hand-knotting.
      </p>

   <a href="/contact">
  <button className="mt-8 px-8 py-3 rounded-full bg-[#B66A4E] text-white font-semibold hover:bg-[#9C573F] transition shadow-lg">
    Start Your Custom Rug
  </button>
</a>

    </div>

    {/* RIGHT IMAGE */}
    <div className="rounded-2xl overflow-hidden shadow-xl">
      <img
        src="https://printify.com/wp-content/uploads/2022/12/Custom-Design-Rugs.jpg"
        className="w-full h-[420px] object-cover hover:scale-105 transition duration-700"
      />
    </div>

  </div>
</section>
<section className="w-full bg-[#fff] py-24 px-6 md:px-20">
  <div className="max-w-6xl mx-auto text-center">

    <h2 className="text-4xl md:text-5xl font-bold text-[#2A3B3C]">
      Made To Order <span className="text-[#B66A4E]">— Just How You Want It</span>
    </h2>

    <p className="mt-4 text-[#2A3B3C]/70 max-w-2xl mx-auto text-lg">
      Customize everything — size, color palette, weave, pattern & finishing.
    </p>

    <div className="grid md:grid-cols-3 gap-10 mt-16">

      <div className="bg-[#F4F1EE] p-8 rounded-xl shadow-md hover:shadow-lg transition">
        <img src="https://cdn-icons-png.flaticon.com/512/1828/1828884.png" className="w-14 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-[#2A3B3C]">Choose Your Design</h3>
        <p className="text-[#2A3B3C]/70 mt-2">Pick from our Oushak, Persian, Modern & Vintage styles.</p>
      </div>

      <div className="bg-[#F4F1EE] p-8 rounded-xl shadow-md hover:shadow-lg transition">
        <img src="https://cdn-icons-png.flaticon.com/512/1829/1829844.png" className="w-14 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-[#2A3B3C]">Customize Size & Colors</h3>
        <p className="text-[#2A3B3C]/70 mt-2">Any size available — from mini rugs to oversized room rugs.</p>
      </div>

      <div className="bg-[#F4F1EE] p-8 rounded-xl shadow-md hover:shadow-lg transition">
        <img src="https://cdn-icons-png.flaticon.com/512/709/709790.png" className="w-14 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-[#2A3B3C]">Handmade & Delivered</h3>
        <p className="text-[#2A3B3C]/70 mt-2">Your custom rug is woven & delivered within 4–8 weeks.</p>
      </div>

    </div>
  </div>
</section>
<section className="relative w-full h-[500px] md:h-[600px] overflow-hidden">
  <img
    src="https://orientalrugofhouston.com/cdn/shop/products/A17321_60f838d4-faa8-4a29-9ab5-c877fbeea69e.jpg"
    className="absolute inset-0 w-full h-full object-cover scale-110"
  />

  <div className="absolute inset-0 bg-black/40"></div>

  <div className="relative z-10 flex flex-col items-center justify-center text-center h-full px-6">
    <h2 className="text-4xl md:text-5xl font-bold text-white drop-shadow-xl">
      Made To Order Rugs
    </h2>
    <p className="mt-6 text-white/90 max-w-2xl leading-relaxed text-lg drop-shadow-md">
      Tell us your size, style, and colors — our master artisans will handcraft  
      a rug that fits your home perfectly.
    </p>
    <a href="/contact">
    <button className="mt-8 px-10 py-3 rounded-full bg-white text-[#2A3B3C] font-semibold hover:bg-[#F4F1EE] transition">
      Customize Now
    </button>
    </a>
    
  </div>
</section>

    </>
  )
}

export default MadeToOrder