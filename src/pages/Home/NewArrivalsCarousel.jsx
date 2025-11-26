import React, { useEffect, useRef, useState } from "react";

export default function ModernSlider() {
 const products = [
  {
    name: "Oushak Rug – Olive Sage",
    price: "₹74,900",
    image:
      "https://americanorientalrug.com/cdn/shop/products/A17904_20AOR_medium.jpg?v=1686890446",
  },
  {
    name: "Vintage Turkish Runner",
    price: "₹54,000",
    image:
      "https://chairish-prod.freetls.fastly.net/image/product/sized/bfef61d1-3755-47c5-9890-8d077defc513/vintage-turkish-runner-rug-in-wool-0214?aspect=max&width=500&height=500",
  },
  {
    name: "Mini Handmade Rug",
    price: "₹16,500",
    image:
      "https://m.media-amazon.com/images/I/81l-fY-ZrNL._AC_UF894,1000_QL80_.jpg",
  },
  {
    name: "Modern Oushak – Blue Mist",
    price: "₹99,900",
    image:
      "https://images-eu.ssl-images-amazon.com/images/I/81kkss2UXOL._AC_UL600_SR600,600_.jpg",
  },
  {
    name: "Hand-Knotted Oushak – Sand Beige",
    price: "₹89,500",
    image:
      "https://orientalrugofhouston.com/cdn/shop/products/A17304_7e98c945-8e1c-455f-97aa-1b21956e8c2e.jpg?v=1736790704",
  },
];


  const sliderRef = useRef(null);
  const [index, setIndex] = useState(0);

  // Auto-scroll every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % products.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Scroll to active card
  useEffect(() => {
    const slider = sliderRef.current;
    if (slider) {
      const cardWidth = slider.children[0].clientWidth;
      slider.scrollTo({
        left: index * (cardWidth + 20),
        behavior: "smooth",
      });
    }
  }, [index]);

  return (
   <section className="w-full bg-white py-20">
  <div className="max-w-[1300px] mx-auto">

    {/* Heading */}
    <div className="text-center mb-14">
      <h2 className="text-3xl md:text-4xl font-bold text-charcoal tracking-wide">
        New Arrivals
      </h2>
      <div className="w-20 h-[3px] bg-burnt mx-auto mt-3 rounded-full"></div>
    </div>

    {/* Slider */}
    <div
      ref={sliderRef}
      className="flex gap-8 overflow-x-scroll no-scrollbar snap-x snap-mandatory"
    >
      {products.map((item, i) => {
        let scaleClass =
          i === index
            ? "scale-100"
            : i === (index + 1) % products.length ||
              i === (index - 1 + products.length) % products.length
            ? "scale-95 opacity-90"
            : "scale-90 opacity-60";

        return (
          <div
            key={i}
            className={`snap-center transform transition-all duration-700 ${scaleClass}
              rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.08)]
              min-w-[260px] md:min-w-[300px] bg-cream overflow-hidden hover:-translate-y-2 hover:shadow-xl`}
          >
            {/* Image */}
            <div className="w-full h-[220px] overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
              />
            </div>

            {/* Content */}
            <div className="p-5">
              <h3 className="text-xl font-semibold text-charcoal leading-tight">
                {item.name}
              </h3>

              <p className="mt-3 text-burnt font-semibold text-[16px] bg-[#C27A56]/10 px-3 py-[6px] inline-block rounded-md shadow-sm">
                {item.price}
              </p>

              <button className="mt-5 w-full py-2.5 rounded-md bg-burnt text-cream font-medium hover:bg-terracotta transition shadow-md">
                View Details
              </button>
            </div>
          </div>
        );
      })}
    </div>

  </div>
</section>

  );
}
