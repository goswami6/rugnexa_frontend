"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FaClipboardList, FaMousePointer, FaShoppingCart, FaTruck } from "react-icons/fa";

export default function SampleOrderingSteps() {
  const steps = [
    {
      title: "Choose Your Rug(s)",
      desc: "Browse our premium rug collection and pick the designs you want to sample.",
      icon: <FaClipboardList className="text-5xl text-terracotta/90" />,
      image:
        "https://m.media-amazon.com/images/I/71HC80rD1jL._AC_UF894,1000_QL80_.jpg",
    },
    {
      title: "Select “Request Sample”",
      desc: "Open the rug details and click the Request Sample button.",
      icon: <FaMousePointer className="text-5xl text-terracotta/90" />,
      image:
        "https://img.freepik.com/free-photo/woman-using-smartphone-fitness-gym-close-up_169016-46945.jpg?semt=ais_hybrid&w=740&q=80",
    },
    {
      title: "Add to Cart",
      desc: "Add one or multiple samples to your cart for a seamless checkout.",
      icon: <FaShoppingCart className="text-5xl text-terracotta/90" />,
      image:
        "https://img.freepik.com/premium-psd/online-shopping-app-mockup_58466-17278.jpg",
    },
    {
      title: "Delivered in 3–5 Days",
      desc: "Your rug samples are shipped safely and delivered anywhere in India.",
      icon: <FaTruck className="text-5xl text-terracotta/90" />,
      image:
        "https://moving.tips/wp-content/uploads/2018/04/how-to-pack-rugs-for-moving.jpg",
    },
  ];

  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <section ref={ref} className="relative w-full bg-white py-40">
      {/* Heading */}
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-bold text-charcoal">
          Sample Ordering in 4 Simple Steps
        </h2>
        <div className="w-20 h-1 bg-terracotta mx-auto rounded-full mt-4"></div>
        <p className="mt-4 text-olive text-lg max-w-2xl mx-auto">
          A seamless experience crafted with care to help you choose the perfect rug.
        </p>
      </div>

      {/* Scroll Area */}
      <div className="relative h-[260vh]">
        {steps.map((step, i) => {
          const start = i / steps.length;
          const end = (i + 1) / steps.length;

          const opacity = useTransform(scrollYProgress, [start, end], [1, 0]);
          const scale = useTransform(scrollYProgress, [start, end], [1, 0.92]);
          const y = useTransform(scrollYProgress, [start, end], [0, -60]);

          return (
            <motion.div
              key={i}
              style={{ opacity, scale, y }}
              className="
                sticky top-32 
                max-w-6xl mx-auto 
                backdrop-blur-xl 
                bg-[#3B2F2F] 
                shadow-[0_12px_40px_rgba(138,74,47,0.20)]
                rounded-3xl 
                p-10 
                flex flex-col md:flex-row 
                gap-10
                border border-terracotta/40
              "
            >
              {/* LEFT IMAGE */}
              <motion.div
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.35 }}
                className="w-full md:w-1/2 rounded-xl overflow-hidden shadow-lg"
              >
                <img
                  src={step.image}
                  className="w-full h-[260px] md:h-[360px] object-cover"
                />
              </motion.div>

              {/* RIGHT CONTENT */}
              <div className="w-full md:w-1/2">
                <div className="mb-4">{step.icon}</div>

                <h3 className="text-3xl font-semibold text-cream mb-3">
                  {step.title}
                </h3>

                <p className="text-cream/70 text-lg leading-relaxed">
                  {step.desc}
                </p>

                <div className="mt-6 w-16 h-[3px] bg-terracotta rounded-full"></div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
