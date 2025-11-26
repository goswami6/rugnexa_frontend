import { motion } from "framer-motion";
import { FaShippingFast, FaPhoneAlt, FaRupeeSign } from "react-icons/fa";
import { GiYarn } from "react-icons/gi"; 
import { MdDesignServices } from "react-icons/md";

export default function ServicesSection() {
  return (
    <section className="w-full bg-white py-24 px-6 md:px-20">
      <div className="max-w-6xl mx-auto text-center">

        {/* HEADER */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-[#2A3B3C]"
        >
          Our Premium Services
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-[#2A3B3C]/80 mt-4 max-w-2xl mx-auto text-lg"
        >
          From custom designs to doorstep delivery — we ensure a smooth and luxurious rug-buying experience.
        </motion.p>

        {/* SERVICES GRID */}
        <div className="grid md:grid-cols-3 gap-10 mt-16">

          {/* Custom Rug Designing */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white shadow-lg rounded-xl p-8 hover:shadow-[0px_10px_30px_rgba(166,124,82,0.35)] transition border border-[#E8E1DA]"
          >
            <GiYarn className="text-5xl text-[#A67C52] mx-auto" />
            <h3 className="mt-6 text-2xl font-semibold text-[#2A3B3C]">
              Custom Rug Designing
            </h3>
            <p className="text-[#2A3B3C]/70 mt-3 leading-relaxed">
              Made-to-order rugs in any size, color, or pattern — perfectly crafted for your home.
            </p>
          </motion.div>

          {/* Styling Guidance */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-white shadow-lg rounded-xl p-8 hover:shadow-[0px_10px_30px_rgba(166,124,82,0.35)] transition border border-[#E8E1DA]"
          >
            <MdDesignServices className="text-5xl text-[#A67C52] mx-auto" />
            <h3 className="mt-6 text-2xl font-semibold text-[#2A3B3C]">
              Home Styling Guidance
            </h3>
            <p className="text-[#2A3B3C]/70 mt-3 leading-relaxed">
              Our experts help you pick the right rug based on space, theme & lighting.
            </p>
          </motion.div>

          {/* Fast Delivery */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white shadow-lg rounded-xl p-8 hover:shadow-[0px_10px_30px_rgba(166,124,82,0.35)] transition border border-[#E8E1DA]"
          >
            <FaShippingFast className="text-5xl text-[#A67C52] mx-auto" />
            <h3 className="mt-6 text-2xl font-semibold text-[#2A3B3C]">
              Fast Pan-India Delivery
            </h3>
            <p className="text-[#2A3B3C]/70 mt-3 leading-relaxed">
              Safe, secure & quick doorstep delivery across India.
            </p>
          </motion.div>

          {/* Support */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="bg-white shadow-lg rounded-xl p-8 hover:shadow-[0px_10px_30px_rgba(166,124,82,0.35)] transition border border-[#E8E1DA]"
          >
            <FaPhoneAlt className="text-5xl text-[#A67C52] mx-auto" />
            <h3 className="mt-6 text-2xl font-semibold text-[#2A3B3C]">
              Dedicated Support
            </h3>
            <p className="text-[#2A3B3C]/70 mt-3 leading-relaxed">
              We're available on WhatsApp & Call for all queries & guidance.
            </p>
          </motion.div>

          {/* Pricing */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0 }}
            className="bg-white shadow-lg rounded-xl p-8 hover:shadow-[0px_10px_30px_rgba(166,124,82,0.35)] transition border border-[#E8E1DA]"
          >
            <FaRupeeSign className="text-5xl text-[#A67C52] mx-auto" />
            <h3 className="mt-6 text-2xl font-semibold text-[#2A3B3C]">
              Honest & Transparent Pricing
            </h3>
            <p className="text-[#2A3B3C]/70 mt-3 leading-relaxed">
              No middlemen. No hidden fees. Premium handmade rugs at fair Indian prices.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
