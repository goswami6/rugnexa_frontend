import React from "react";

export default function VisitShowroomBanner() {
  return (
    <section className="relative w-full h-[400px] md:h-[520px] overflow-hidden">
      
      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0">
        <img
          src="https://images-cdn.ubuy.ae/668126e40a54cb1e583e6e4a-persian-style-carpet-livingroom-nordic.jpg"
          alt="Showroom"
          className="w-full h-full object-cover"
        />
      </div>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"></div>

      {/* CONTENT */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="bg-white/90 backdrop-blur-sm px-6 md:px-12 py-10 md:py-14 rounded-xl max-w-2xl text-center shadow-xl">

          <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-4">
            Schedule an appointment to shop in person!
          </h2>

          <p className="text-charcoal/80 leading-relaxed mb-6">
            Are you in the Fairhope, AL area or planning a getaway on the Gulf Coast? 
            Schedule an appointment to check out our gorgeous rugs 
          </p>

          <a
            href="/contact"
            className="inline-block bg-burnt text-cream font-semibold px-6 py-3 rounded-md shadow-md hover:bg-terracotta transition"
          >
            Come see us!
          </a>

        </div>
      </div>
    </section>
  );
}
