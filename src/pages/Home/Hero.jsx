import React, { useEffect } from "react";

export default function Hero() {

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fade-up");
          }
        });
      },
      { threshold: 0.2 }
    );

    const elements = document.querySelectorAll(".scroll-animate");
    elements.forEach((el) => observer.observe(el));
  }, []);

  return (
    <>
      <section className="relative w-full h-[80vh] md:h-[90vh] overflow-hidden">

        {/* Background Image */}
        <img
          src="https://images.jaipurrugs.com/blog/2025/3/PO-366/sage-green-rugs-for-living-room.jpg"
          alt="Rugcrafter premium handmade rugs"
          className="absolute inset-0 w-full h-full object-cover transform scale-105 md:scale-110 will-change-transform"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Content */}
        <div className="relative h-full flex items-center justify-end md:justify-end px-6 md:px-16">
          <div className="max-w-xl text-right">

            {/* Heading */}
            <h1 className="scroll-animate text-4xl md:text-5xl font-bold leading-tight text-charcoal drop-shadow-md">
              Handcrafted to live <br />
               with you for generations.
            </h1>

            {/* Subtext */}
            <p className="scroll-animate mt-4 text-[15px] md:text-base text-cream leading-relaxed fade-delay">
              Our hand-knotted rugs are crafted with luxurious wool and timeless artistry. Every piece is made to last, created with care, and perfect for homes filled with warmth, laughter, and unforgettable moments.
            </p>

            {/* Buttons */}
            <div className="scroll-animate mt-6 flex items-center justify-end gap-4 fade-delay">
              <a
                href="/shop"
                className="px-6 py-3 bg-white text-[#A68A75] font-semibold shadow-md hover:bg-[#F2E8D5] hover:text-[#8A4A2F] transition rounded-md"
              >
                Search More
              </a>

              <a
                href="/made-to-order"
                className="px-6 py-3 bg-[#A68A75] text-white font-semibold hover:bg-[#B66A4E] transition rounded-md shadow-md"
              >
                MADE TO ORDER
              </a>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
