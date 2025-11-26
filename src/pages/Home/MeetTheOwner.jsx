import React from "react";

export default function MeetTheOwner() {
  return (
   <section className="w-full bg-cream py-20">
  <div className="max-w-[1300px] mx-auto px-6 md:px-12 relative">

    {/* GRID CONTAINER */}
    <div className="grid md:grid-cols-2 gap-0 items-center">

      {/* LEFT — IMAGE */}
      

      {/* RIGHT — TEXT CARD (OVERLAPPING) */}
      <div className="relative">
        <div
          className="
            bg-[#3B2F2F]
            text-cream
            p-10 md:p-14
            rounded-lg shadow-xl
            md:absolute
            md:-right-20
            md:top-1/2
            md:-translate-y-1/2
            max-w-xl
          "
        >
          <h2 className="text-3xl md:text-4xl font-bold leading-snug mb-4">
            Back by Popular Demand — Our Iconic Modern Oushak Returns!
          </h2>

          <p className="text-cream/90 leading-relaxed mb-4">
            A customer favorite, this Modern Oushak blends a warm grey foundation with layered tones of sage, moss green, soft blue, tan, and muted grey. The result is a soothing yet sophisticated palette that elevates any space.
          </p>

          <p className="text-cream/90 leading-relaxed mb-6">
           Perfect as a cozy bedroom rug, a statement living room or dining room piece, or a stylish kitchen runner. Hand-knotted with care and ready to ship immediately.
            <em> ready to ship now</em>.
          </p>

          <a
            href="/shop"
            className="inline-block mt-4 px-6 py-3 bg-burnt text-cream rounded-md font-semibold shadow-md hover:bg-terracotta transition"
          >
            Shop HERE!
          </a>
        </div>
      </div>

      <div className="rounded-lg overflow-hidden shadow-lg">
        <img
          src="https://vintagerugsbythebay.com/cdn/shop/files/VintageRugsByTheBay-110.jpg?v=1713971176"
          alt="Owner sitting on premium rug"
          className="w-full h-full object-cover"
        />
      </div>

    </div>
  </div>
</section>

  );
}
