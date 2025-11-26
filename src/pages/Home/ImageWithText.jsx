import React from "react";

export default function ImageWithText() {
  return (
    <section className="w-full bg-cream py-16 md:py-24">
      <div className="max-w-[1300px] mx-auto relative px-6 md:px-10">

        {/* GRID WRAPPER */}
        <div className="grid md:grid-cols-2 gap-10 items-center relative">

          {/* IMAGE BLOCK */}
          <div className="overflow-hidden rounded-lg shadow-lg">
            <img
              src="https://vintagerugsbythebay.com/cdn/shop/files/FullSizeRender_91374a22-421b-432e-bbbe-a0a56e0ab269.jpg?v=1756829193"
              alt="Premium Oushak Rug"
              className="w-full h-full object-cover transform hover:scale-105 transition-all duration-[900ms]"
            />
          </div>

          {/* TEXT BLOCK */}
          <div className="relative">
            <div
              className="
                bg-[#A68A75]  /* warm taupe – premium earthy theme */
                text-cream
                p-10
                md:p-14
                rounded-xl
                shadow-2xl
                md:absolute
                md:-left-20
                md:top-1/2
                md:-translate-y-1/2
                animate-fadeSlideUp
                max-w-xl
              "
            >
              <h2 className="text-3xl md:text-4xl font-bold leading-snug mb-5">
               Made to Be Lived On. Built to Be Passed Down.
              </h2>

              <p className="text-cream/90 leading-relaxed mb-4">
                Each RUGNEXA rug is hand-knotted using the finest wool, blending traditional craftsmanship with enduring beauty. Designed to withstand life, yet crafted delicately—our rugs bring elegance, comfort, and heritage into every home.
              </p>

              <p className="text-cream/90 leading-relaxed mb-8">
                Luxurious wool, iconic craftsmanship, and lasting durability—our hand-knotted rugs are made for real homes, real families, and real moments. 
                <em> ready to ship now.</em>
              </p>

              <a
                href="/shop"
                className="
                  inline-block
                  mt-2
                  px-7
                  py-3
                  rounded-md
                  bg-burnt
                  text-cream
                  font-semibold
                  shadow-md
                  hover:bg-terracotta
                  transition-all
                "
              >
                Shop HERE!
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
