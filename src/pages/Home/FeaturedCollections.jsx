import React from "react";

export default function FeaturedCollections() {
  const collections = [
    {
      title: "In Stock Rugs",
      image:
        "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1200&q=80",
      link: "/shop",
    },
    {
      title: "Made To Order",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      link: "/made-to-order",
    },
    {
      title: "Runners",
      image:
        "https://m.media-amazon.com/images/I/81IjXNzgucL._AC_UF894,1000_QL80_.jpg",
      link: "/shop",
    },
    {
      title: "Mini Rugs",
      image:
        "https://m.media-amazon.com/images/I/91b4EH1g54L._AC_UF894,1000_QL80_.jpg",
      link: "/shop",
    },
  ];

  return (
    <section className="w-full bg-cream py-16 md:py-24">
      <div className="max-w-[1300px] mx-auto px-6 md:px-10 text-center">
        
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-10">
          Featured Collections
        </h2>

        {/* Grid */}
        <div className="grid md:grid-cols-4 gap-6">
          {collections.map((item, index) => (
            <a
              key={index}
              href={item.link}
              className="group relative overflow-hidden rounded-lg shadow-lg cursor-pointer"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-[260px] object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition"></div>

              {/* Title */}
              <h3 className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center text-cream text-xl font-semibold tracking-wide drop-shadow-md">
                {item.title}
              </h3>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
