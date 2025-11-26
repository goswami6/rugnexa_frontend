import { motion } from "framer-motion";
import { FaBrush, FaLayerGroup, FaHandsHelping, FaTruck } from "react-icons/fa";

export default function OurProcessSection() {
  const steps = [
    {
      title: "Design & Color Planning",
      desc: "Every rug begins with sketching motifs, choosing earthy palettes, and crafting a design that blends tradition with modern living.",
      icon: <FaBrush className="text-5xl text-[#A67C52]" />,
      image: "https://americanorientalrug.com/cdn/shop/files/A18740_20aor.jpg?v=1711960683",
    },
    {
      title: "Dyeing & Yarn Preparation",
      desc: "Pure wool is hand-washed and naturally dyed to achieve rich shades that age beautifully over time.",
      icon: <FaLayerGroup className="text-5xl text-[#A67C52]" />,
      image: "https://i.pinimg.com/736x/de/91/16/de911626f58f536f279b42c44dcf837c.jpg",
    },
    {
      title: "Hand-Knotting by Skilled Artisans",
      desc: "Thousands of knots are tied by hand every day — a process that takes weeks or even months to complete.",
      icon: <FaHandsHelping className="text-5xl text-[#A67C52]" />,
      image: "https://orientalrugofhouston.com/cdn/shop/products/A17321_60f838d4-faa8-4a29-9ab5-c877fbeea69e.jpg",
    },
    {
      title: "Finishing & Delivery",
      desc: "Washing, trimming, stretching, and final detailing ensure the rug is smooth, durable, and ready for your home.",
      icon: <FaTruck className="text-5xl text-[#A67C52]" />,
      image: "https://orientalrugofhouston.com/cdn/shop/products/A18709_20ebay_530x@2x.jpg?v=1736805047",
    },
  ];

  return (
    <section className="w-full bg-[#F4F1EE] py-24 px-6 md:px-20">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-5xl font-bold text-center text-[#2A3B3C]"
        >
          Our Process: From Wool to Masterpiece
        </motion.h2>

        <p className="text-center text-[#2A3B3C]/80 mt-4 max-w-2xl mx-auto text-lg">
          Each rug passes through skilled artisans, time, effort, and heritage.
        </p>

        {/* Timeline */}
        <div className="mt-20 space-y-32 relative">

          {/* vertical line */}
          <div className="hidden md:block absolute top-0 left-1/2 w-[3px] bg-[#A67C52]/20 h-full -translate-x-1/2"></div>

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.7 }}
              className={`
                grid md:grid-cols-2 gap-14 items-center relative
                ${index % 2 !== 0 ? "md:flex-row-reverse" : ""}
              `}
            >
              {/* Image Box */}
              <div
                className={`
                  rounded-2xl overflow-hidden shadow-xl
                  ${index % 2 !== 0 ? "md:order-2" : "md:order-1"}
                `}
              >
                <motion.img
                  src={step.image}
                  className="w-full h-[330px] md:h-[420px] object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.5 }}
                />
              </div>

              {/* Text Content */}
              <div
                className={`
                  bg-white/80 backdrop-blur-sm p-10 rounded-xl shadow-lg relative
                  ${index % 2 !== 0 ? "md:order-1" : "md:order-2"}
                `}
              >
                {/* Dot Positioning */}
                <div
                  className={`
                    hidden md:block absolute w-6 h-6 bg-[#A67C52] rounded-full shadow-md top-8
                    ${index % 2 === 0 ? "left-[-20px]" : "right-[-20px]"}
                  `}
                ></div>

                <div className="mb-4">{step.icon}</div>

                <h3 className="text-3xl font-semibold text-[#2A3B3C]">
                  {step.title}
                </h3>

                <p className="text-[#2A3B3C]/70 mt-3 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
