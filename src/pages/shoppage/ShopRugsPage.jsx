import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function ShopRugsPage() {

  const categories = [
    "All Rugs",
    "Modern Oushak",
    "Vintage Rugs",
    "Hand-Knotted Wool",
    "Runner Rugs",
    "Living Room Rugs",
  ];

  const rugs = [
    {
      id: 1,
      name: "Evangeline Modern Oushak",
      category: "Modern Oushak",
      price: "₹18,999",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlElxgJHyJvgbKHweTC3BglHQTKudzSX2UTy5t0db0QdHrb3w0G9AoLnZzCbcygRfd7TQ&usqp=CAU",
    },
    {
      id: 2,
      name: "Olive Sage Turkish Oushak",
      category: "Modern Oushak",
      price: "₹22,499",
      image:
        "https://cdn20.pamono.com/p/g/1/2/1294036_ku5nx02uvw/antique-turkish-green-wool-oushak-handmade-area-rug-10.jpg",
    },
    {
      id: 3,
      name: "Hand-Knotted Wool Rug",
      category: "Hand-Knotted Wool",
      price: "₹15,499",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOS321fR5WcGuEZTbPY3W4twxTtaNWtDzkqQ&s",
    },
    {
      id: 4,
      name: "Vintage Persian Runner",
      category: "Runner Rugs",
      price: "₹12,999",
      image:
        "https://m.media-amazon.com/images/I/71FBn1H0duL._AC_UF894,1000_QL80_.jpg",
    },
  ];

  const [activeCategory, setActiveCategory] = useState("All Rugs");

  const filteredRugs =
    activeCategory === "All Rugs"
      ? rugs
      : rugs.filter((r) => r.category === activeCategory);

  return (
    <div className="w-full bg-[#F4F1EE]">

      {/* ⭐ HERO BANNER */}
      <section
        className="relative w-full h-[360px] bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://i.pinimg.com/736x/de/91/16/de911626f58f536f279b42c44dcf837c.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

        <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
            Shop Handmade Luxury Rugs
          </h1>
          <p className="text-white/90 mt-4 text-lg max-w-2xl drop-shadow-md">
            Discover modern Oushaks, vintage classics & hand-knotted rugs—crafted for elegance & everyday living.
          </p>
        </div>
      </section>

      {/* ⭐ FILTER SECTION */}
      <section className="py-12 px-6 md:px-20">
        <h2 className="text-2xl font-semibold text-[#2A3B3C] text-center mb-8">
          Explore by Category
        </h2>

        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((cat, i) => (
            <button
              key={i}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-3 rounded-full border font-medium transition ${
                activeCategory === cat
                  ? "bg-[#B66A4E] text-white border-[#B66A4E] shadow-md"
                  : "border-[#2A3B3C] text-[#2A3B3C] hover:bg-[#2A3B3C] hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* ⭐ RUG GRID */}
      <section className="px-6 md:px-20 pb-24">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
          {filteredRugs.map((rug) => (
            <div
              key={rug.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-2xl transition"
            >
              {/* Image */}
              <Link to={`/rug/${rug.id}`}>
                <div className="h-[260px] overflow-hidden">
                  <img
                    src={rug.image}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />
                </div>
              </Link>

              {/* Details */}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-[#2A3B3C]">
                  {rug.name}
                </h3>
                <p className="mt-2 text-[#B66A4E] font-medium">{rug.price}</p>

                <Link to={`/rug/${rug.id}`}>
                  <button className="mt-4 w-full py-2 rounded-md bg-[#B66A4E] text-white hover:bg-[#9C573F] transition">
                    View Details
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
