"use client";
import React, { useState } from "react";

export default function RugSampleGallery() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedSample, setSelectedSample] = useState(null); // modal state

  const categories = [
    "All",
    "Wool Rugs",
    "Hand-Knotted",
    "Hand-Tufted",
    "Braided",
    "Custom Logo Rugs",
    "Jute Rugs",
    "Shaggy Rugs",
    "Cotton Rugs",
  ];

  const samples = [
    {
      img: "https://bharatrugstory.com/wp-content/uploads/2024/09/il_794xN.6252873708_1h3j.jpg",
      name: "Vintage Persian Rug",
      material: "Wool",
      knot: "Hand-Knotted",
      category: "Wool Rugs",
      thickness: "10–12 mm",
      texture: "Soft",
      price: "$8 – $12 per sq ft",
      sizes: ["2x3", "3x5", "4x6", "Custom"],
    },
    {
      img: "https://m.media-amazon.com/images/I/81fITDnlQkL.jpg",
      name: "Boho Textured Rug",
      material: "Jute",
      knot: "Hand-Tufted",
      category: "Jute Rugs",
      thickness: "8–10 mm",
      texture: "Coarse",
      price: "$5 – $7 per sq ft",
      sizes: ["2x3", "3x5", "4x6", "Custom"],
    },
    {
      img: "https://m.media-amazon.com/images/I/8147im+LIWL._AC_UF894,1000_QL80_.jpg",
      name: "Luxury Moroccan Rug",
      material: "Wool & Cotton",
      knot: "Hand-Knotted",
      category: "Hand-Knotted",
      thickness: "12–15 mm",
      texture: "Plush",
      price: "$12 – $18 per sq ft",
      sizes: ["2x3", "3x5", "4x6", "Custom"],
    },
  ];

  const filteredSamples =
    activeFilter === "All"
      ? samples
      : samples.filter((item) => item.category === activeFilter);

  return (
   <>
    <section className="py-20 bg-cream">
      <div className="container mx-auto px-6">
        
        {/* Title */}
        <div className="text-center mb-10">
          <h6 className="uppercase text-terracotta font-semibold tracking-wider">
            Rug Samples
          </h6>
          <h2 className="text-4xl font-bold text-charcoal">
            Explore Our Premium Rug Samples
          </h2>
        </div>

        {/* FILTER BUTTONS */}
        <div className="flex flex-wrap justify-center gap-4 mb-14">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold border transition 
                ${
                  activeFilter === cat
                    ? "bg-terracotta text-white border-terracotta"
                    : "border-tealdeep text-tealdeep hover:bg-tealdeep hover:text-white"
                }
              `}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredSamples.map((item, idx) => (
            <div
              key={idx}
              className="group rounded-xl overflow-hidden shadow-lg bg-white
              transition transform hover:scale-[1.04] hover:shadow-[0_8px_30px_rgba(138,74,47,0.35)]"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-64 object-cover transition-transform duration-500 
                  group-hover:scale-110"
                />
              </div>

              {/* Info */}
              <div className="p-5 space-y-2">
                <h3 className="text-xl font-semibold text-charcoal">
                  {item.name}
                </h3>

                <p className="text-olive text-sm">
                  <span className="font-semibold">Material:</span> {item.material}
                </p>

                <p className="text-olive text-sm">
                  <span className="font-semibold">Knot Type:</span> {item.knot}
                </p>

                <button
                  onClick={() => setSelectedSample(item)}
                  className="mt-3 text-tealdeep font-semibold hover:text-terracotta transition"
                >
                  View Details →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* EMPTY */}
        {filteredSamples.length === 0 && (
          <p className="text-center text-charcoal mt-10 text-lg">
            No samples found in this category.
          </p>
        )}
      </div>

      {/* MODAL */}
      {selectedSample && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-6">
          <div className="bg-white rounded-xl max-w-3xl w-full p-6 relative shadow-2xl animate-fadeIn">

            {/* Close Button */}
            <button
              onClick={() => setSelectedSample(null)}
              className="absolute top-3 right-3 text-charcoal text-2xl hover:text-terracotta"
            >
              ✕
            </button>

            {/* Modal Content */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Left image */}
              <img
                src={selectedSample.img}
                alt={selectedSample.name}
                className="w-full h-full rounded-lg object-cover shadow-md"
              />

              {/* Right info */}
              <div>
                <h2 className="text-2xl font-bold text-charcoal mb-3">
                  {selectedSample.name}
                </h2>

                <p className="text-olive mb-1">
                  <strong>Material:</strong> {selectedSample.material}
                </p>

                <p className="text-olive mb-1">
                  <strong>Knot Type:</strong> {selectedSample.knot}
                </p>

                <p className="text-olive mb-1">
                  <strong>Thickness:</strong> {selectedSample.thickness}
                </p>

                <p className="text-olive mb-1">
                  <strong>Texture Type:</strong> {selectedSample.texture}
                </p>

                <p className="text-olive mb-1">
                  <strong>Estimated Price:</strong> {selectedSample.price}
                </p>

                <p className="text-olive mb-1">
                  <strong>Available Sizes:</strong>
                </p>
                <div className="flex flex-wrap gap-2 mt-1">
                  {selectedSample.sizes.map((size) => (
                    <span
                      key={size}
                      className="px-3 py-1 bg-cream border border-tealdeep text-charcoal text-sm rounded-full"
                    >
                      {size}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="mt-5 flex flex-col gap-3">
                  <button className="bg-tealdeep text-white py-2 rounded-md font-semibold hover:bg-charcoal transition">
                    Order Sample
                  </button>
                  <button className="border border-terracotta text-terracotta py-2 rounded-md font-semibold hover:bg-terracotta hover:text-white transition">
                    Request Custom Color
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
    <section className="relative w-full py-14  overflow-hidden -mt-23 z-10">

                {/* BACKGROUND TEXTURE */}
                {/* <div
                    className="absolute inset-0 opacity-20 bg-cover bg-center"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1600166898405-da9535204843?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
                    }}
                ></div> */}

                <div className="relative max-w-[1300px] mx-auto px-6 md:px-12">

                    <div className="bg-burnt rounded-xl shadow-xl flex flex-col md:flex-row items-center justify-between p-10 md:p-12 gap-8">

                        {/* LEFT TEXT */}
                        <div className="flex-1 text-left">
                            <h2 className="text-3xl md:text-4xl font-bold text-cream mb-3">
                                Get a Professional Service
                            </h2>

                            <p className="text-cream/85 text-lg leading-relaxed max-w-xl">
                                Laminate flooring is a type of synthetic flooring designed
                                to look like hardwood, tile, or other natural materials.
                            </p>
                        </div>

                        {/* RIGHT SIDE — PHONE BOX */}
                        <div className="flex items-center gap-4 bg-white text-charcoal px-6 py-4 rounded-full shadow-lg">
                            {/* Phone Icon */}
                            <div className="w-14 h-14 rounded-full bg-burnt flex items-center justify-center text-cream text-3xl shadow-md">
                                📞
                            </div>

                            {/* Number */}
                            <div className="text-xl font-semibold tracking-wide">
                                +91 3060 420 001
                            </div>
                        </div>
                    </div>

                </div>
            </section>
   
   
   </>
  );
}
