import React, { useState, useEffect } from "react";

const testimonials = [
  {
    text: `"This rug is absolutely stunning! The colors are even richer in person. Loved the fast delivery!"`,
    author: "~ Priya M., Mumbai",
    image:
      "https://i.pinimg.com/736x/de/91/16/de911626f58f536f279b42c44dcf837c.jpg",
  },
  {
    text: `"Our living room looks completely transformed. Quality is excellent — totally worth it!"`,
    author: "~ Rohan S., Bengaluru",
    image:
      "https://orientalrugofhouston.com/cdn/shop/products/A17321_60f838d4-faa8-4a29-9ab5-c877fbeea69e.jpg?v=1736790761",
  },
  {
    text: `"I’ve never been happier with a home purchase. The rug feels luxurious and looks gorgeous!"`,
    author: "~ Kavya L., Pune",
    image:
      "https://orientalrugofhouston.com/cdn/shop/products/A18709_20ebay_530x@2x.jpg?v=1736805047",
  },
  {
    text: `"Beautiful craftsmanship. The colors match perfectly with our décor. Highly recommended!"`,
    author: "~ Meera T., Delhi",
    image:
      "https://orientalrugofhouston.com/cdn/shop/products/A18719_20ebay_530x@2x.jpg?v=1736805193",
  },
];

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () =>
    setIndex((prev) => (prev + 1) % testimonials.length);

  const prevSlide = () =>
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="relative w-full overflow-hidden">

      {/* Heading */}
      <div className="text-center py-10">
        <h2 className="text-4xl md:text-5xl font-bold text-[#2A3B3C] tracking-wide">
          What Our Customers Say
        </h2>
        <p className="text-[#A68A75] mt-3 text-lg">
          Real stories. Real homes. Real beauty.
        </p>
      </div>

      {/* FULL BACKGROUND SLIDER */}
      <div className="relative w-full h-[500px] md:h-[650px] rounded-xl overflow-hidden">

        {/* BACKGROUND IMAGE */}
        <img
          src={testimonials[index].image}
          className="w-full h-full object-cover transition-all duration-700"
          alt="testimonial background"
        />

        {/* DARK OVERLAY FOR PREMIUM LOOK */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* TEXT CONTENT */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <h2 className="text-2xl md:text-4xl font-semibold text-white max-w-4xl leading-snug drop-shadow-2xl">
            {testimonials[index].text}
          </h2>

          <p className="mt-6 text-lg font-medium text-[#F8F3ED] drop-shadow-md">
            {testimonials[index].author}
          </p>
        </div>

        {/* LEFT BUTTON */}
        <button
          onClick={prevSlide}
          className="absolute left-6 top-1/2 -translate-y-1/2 
          bg-[#F8F3ED]/80 hover:bg-[#F8F3ED] text-[#2A3B3C]
          px-4 py-3 rounded-full shadow-xl backdrop-blur-md 
          text-xl font-bold transition"
        >
          ‹
        </button>

        {/* RIGHT BUTTON */}
        <button
          onClick={nextSlide}
          className="absolute right-6 top-1/2 -translate-y-1/2 
          bg-[#F8F3ED]/80 hover:bg-[#F8F3ED] text-[#2A3B3C]
          px-4 py-3 rounded-full shadow-xl backdrop-blur-md 
          text-xl font-bold transition"
        >
          ›
        </button>

        {/* DOT INDICATORS */}
        <div className="absolute bottom-6 w-full flex justify-center gap-3">
          {testimonials.map((_, i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full transition-all ${
                i === index ? "bg-[#F8F3ED]" : "bg-white/40"
              }`}
            ></div>
          ))}
        </div>
      </div>
    </section>
  );
}
