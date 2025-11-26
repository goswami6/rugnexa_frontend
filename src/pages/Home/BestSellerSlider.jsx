import React, { useRef, useState, useEffect } from "react";

export default function BestSellerSlider() {
  const sliderRef = useRef(null);
  const [currentPage, setCurrentPage] = useState(1);

 const products = [
  {
    name: "Emerson Modern Oushak Rug | In Stock",
    price: "₹14,499",
    image:
      "https://www.famerugs.com/cdn/shop/files/Livingroom_4f9c5203-60ec-4b01-acf8-68eed88522aa.jpg?v=1750150534&width=480",
  },
  {
    name: "Evangeline Modern Oushak Rug | In Stock",
    price: "₹14,499",
    image:
      "https://vimlainternational.com/wp-content/uploads/2023/08/37_page-0008-2.jpg",
  },
  {
    name: "Susie Blue Modern Oushak Rug | In Stock",
    price: "₹14,499",
    image:
      "https://i.etsystatic.com/18729759/r/il/8ae612/7272436764/il_570xN.7272436764_s7ex.jpg",
  },
  {
    name: "Evangeline Modern Oushak Rug | Made to Order",
    price: "₹18,499",
    image:
      "https://i.pinimg.com/736x/b2/97/49/b29749bb9080d8548ab3501d5c9eb066.jpg",
  },
  {
    name: "Emily Modern Oushak Rug | In Stock",
    price: "₹13,499",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKdgLI2tmpUzFEjxm4GJ4N_rO36Q7NeDVuyr3HaE0mkfOn3R1o6ma3MBijmILaQMc08Ek&usqp=CAU",
  },
];


  // scroll to next batch
  const next = () => {
    const slider = sliderRef.current;
    if (!slider) return;
    slider.scrollBy({ left: slider.clientWidth, behavior: "smooth" });
  };

  // scroll to previous batch
  const prev = () => {
    const slider = sliderRef.current;
    if (!slider) return;
    slider.scrollBy({ left: -slider.clientWidth, behavior: "smooth" });
  };

  // update page indicator
 useEffect(() => {
  const slider = sliderRef.current;
  if (!slider) return;

  const handleScroll = () => {
    const page = Math.round(slider.scrollLeft / slider.clientWidth) + 1;
    setCurrentPage(page);
  };

  slider.addEventListener("scroll", handleScroll);

  return () => {
    if (slider) {
      slider.removeEventListener("scroll", handleScroll);
    }
  };
}, []);


  return (
    <section className="w-full bg-white py-16">
      <div className="max-w-[1400px] mx-auto px-6">

        {/* TITLE */}
        <h2 className="text-center text-4xl font-bold text-charcoal mb-2">
          Bestsellers
        </h2>

        <p className="text-center text-olive mb-10 text-lg">
          Explore our customers’ favourite picks — every rug can be custom-made in any size you desire.
        </p>

        {/* SLIDER */}
        <div className="relative">
          {/* Scroll Wrapper */}
          <div
            ref={sliderRef}
            className="flex gap-8 overflow-x-scroll scroll-smooth no-scrollbar snap-x snap-mandatory pb-4"
          >
            {products.map((item, i) => (
              <div
                key={i}
                className="min-w-[300px] snap-start flex flex-col"
              >
                {/* IMAGE */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-[350px] object-cover rounded-md shadow-sm"
                />

                {/* TEXT */}
                <h3 className="mt-4 text-lg text-charcoal font-medium">
                  {item.name}
                </h3>

                <p className="text-olive mt-1">{item.price}</p>
              </div>
            ))}
          </div>

          {/* ARROWS */}
          <button
            onClick={prev}
            className="absolute top-1/2 -left-4 transform -translate-y-1/2 bg-white shadow-md p-2 rounded-full border hover:bg-cream"
          >
            ‹
          </button>

          <button
            onClick={next}
            className="absolute top-1/2 -right-4 transform -translate-y-1/2 bg-white shadow-md p-2 rounded-full border hover:bg-cream"
          >
            ›
          </button>
        </div>

        {/* PAGINATION */}
        <div className="text-center mt-6 text-charcoal">
          {currentPage} / {products.length}
        </div>

      </div>
    </section>
  );
}
