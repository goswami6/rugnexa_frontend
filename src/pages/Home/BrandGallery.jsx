import React, { useEffect, useRef } from "react";

export default function GallerySection() {
  const scrollRef = useRef(null);

  const images = [
    "https://pava.peerduck.com/wp-content/uploads/2023/03/f4tgh44t.png",
    "https://pava.peerduck.com/wp-content/uploads/2023/03/vrgvrg.png",
    "https://pava.peerduck.com/wp-content/uploads/2023/03/42gft4v.png",
    "https://pava.peerduck.com/wp-content/uploads/2023/03/eirhnfr.png",
  ];

  useEffect(() => {
    const slider = scrollRef.current;
    let scrollX = 0;

    const autoScroll = () => {
      if (!slider) return;
      scrollX += 1.2;
      slider.scrollLeft = scrollX;

      if (scrollX >= slider.scrollWidth / 2) {
        scrollX = 0;
      }
    };

    const interval = setInterval(autoScroll, 20);
    return () => clearInterval(interval);
  }, []);

  return (
  <section className="w-full bg-[#C27A56]/10 py-24 px-6 md:px-12 overflow-hidden">
  <div className="max-w-[1400px] mx-auto">

    {/* TEXT SECTION */}
    <div className="flex flex-col md:flex-row md:items-start md:gap-10 mb-16">
      <div>
        <h2 className="text-4xl md:text-5xl font-bold text-charcoal leading-tight">
          Discover our gallery of <br /> recent works
        </h2>

        <p className="mt-6 text-charcoal/80 text-lg leading-relaxed max-w-xl">
          We offer commercial and domestic flooring at great prices.
          Contact us today for a free estimate.
        </p>

        
      </div>
    </div>

    {/* AUTO SLIDER */}
    <div
      ref={scrollRef}
      className="flex gap-10 overflow-x-scroll no-scrollbar whitespace-nowrap py-6"
    >
      {[...images, ...images].map((src, i) => {
        const isBig = i % 2 === 0;

        return (
          <div
            key={i}
            className={`
              relative min-w-[350px] overflow-hidden rounded-xl shadow-xl group
              flex items-center
              ${isBig ? "h-[420px]" : "h-[300px] mt-14"}
            `}
          >
            <img
              src={src}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              alt="gallery"
            />
          </div>
        );
      })}
    </div>

  </div>
</section>

  );
}
