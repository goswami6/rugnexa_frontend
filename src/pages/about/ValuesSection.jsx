import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";

export default function ValuesSection() {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="w-full py-24 px-6 md:px-20 bg-[#F4F1EE]">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-[#2A3B3C] text-center mb-14"
        >
          Our Promise & Values
        </motion.h2>

        {/* 4 VALUES GRID */}
        <div className="grid md:grid-cols-2 gap-12">

          {/* QUALITY CRAFTSMANSHIP */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex gap-4 items-start"
          >
            <FaCheckCircle className="text-[#B66A4E] text-3xl mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-[#2A3B3C] mb-2">
                Quality Craftsmanship
              </h3>
              <p className="text-[#2A3B3C]/80 leading-relaxed">
                Each rug is handmade using premium wool and centuries-old weaving
                techniques that preserve India’s rich textile heritage.
              </p>
            </div>
          </motion.div>

          {/* ETHICAL & SUSTAINABLE */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex gap-4 items-start"
          >
            <FaCheckCircle className="text-[#B66A4E] text-3xl mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-[#2A3B3C] mb-2">
                Ethical & Sustainable
              </h3>
              <p className="text-[#2A3B3C]/80 leading-relaxed">
                We support fair wages, safe working conditions, and environmentally
                responsible production across all weaving processes.
              </p>
            </div>
          </motion.div>

          {/* DESIGNED TO LAST */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex gap-4 items-start"
          >
            <FaCheckCircle className="text-[#B66A4E] text-3xl mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-[#2A3B3C] mb-2">
                Designed to Last
              </h3>
              <p className="text-[#2A3B3C]/80 leading-relaxed">
                Durable, fade-resistant, kid-friendly, and made to thrive in
                real Indian homes — from cozy apartments to large living spaces.
              </p>
            </div>
          </motion.div>

          {/* HONEST PRICING */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex gap-4 items-start"
          >
            <FaCheckCircle className="text-[#B66A4E] text-3xl mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-[#2A3B3C] mb-2">
                Honest Pricing
              </h3>
              <p className="text-[#2A3B3C]/80 leading-relaxed">
                No huge markups — premium handmade quality at fair, accessible,
                transparent prices. Luxury without compromises.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
