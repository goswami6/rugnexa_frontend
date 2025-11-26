"use client";
import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

export default function FAQsPage() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: "How do I request rug samples?",
      a: "Simply open any rug product page and click the “Request Sample” button. Choose your sample size and proceed with checkout.",
    },
    {
      q: "How long does sample delivery take?",
      a: "Rug samples are delivered across India within 3–5 business days through our trusted courier partners.",
    },
    {
      q: "Are the samples free?",
      a: "Yes! The cost is fully refundable when you place a custom or full-sized rug order.",
    },
    {
      q: "Can I customize rug colors, size, or texture?",
      a: "Absolutely. We specialize in customized and made-to-order rugs in any color, shape, size, or pattern.",
    }
  ];

  return (
    <section className="bg-cream min-h-screen py-24 px-6">
      
      {/* Page Header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-charcoal">
          Frequently Asked Questions
        </h2>
        <div className="w-20 h-1 bg-terracotta mx-auto rounded-full mt-4"></div>
        <p className="mt-4 text-olive max-w-2xl mx-auto">
          Everything you need to know about ordering, customization, and care.
        </p>
      </div>

      {/* FAQ Accordion */}
      <div className="max-w-4xl mx-auto space-y-6">
        {faqs.map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl p-6 shadow-[0_6px_20px_rgba(0,0,0,0.06)] border border-terracotta/20"
          >
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex justify-between items-center text-left"
            >
              <h3 className="text-xl font-semibold text-charcoal">
                {item.q}
              </h3>
              <FaChevronDown
                className={`text-terracotta transition duration-300 ${
                  openIndex === i ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Answer */}
            <div
              className={`overflow-hidden transition-all duration-500 ${
                openIndex === i ? "max-h-96 mt-4" : "max-h-0"
              }`}
            >
              <p className="text-charcoal/80 leading-relaxed">
                {item.a}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Additional FAQ Categories (Optional Expansion) */}
      <div className="max-w-4xl mx-auto mt-24">
        <h3 className="text-2xl font-bold text-charcoal mb-6">
          More Questions?
        </h3>

        <div className="grid md:grid-cols-2 gap-8">
          
          <div className="bg-white p-6 rounded-2xl shadow border border-terracotta/20">
            <h4 className="text-xl font-semibold text-charcoal mb-3">
              Custom Rug Orders
            </h4>
            <p className="text-charcoal/80 leading-relaxed">
              From unique shapes to custom colors, our artisans can build any rug you dream of.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow border border-terracotta/20">
            <h4 className="text-xl font-semibold text-charcoal mb-3">
              Shipping & Delivery
            </h4>
            <p className="text-charcoal/80 leading-relaxed">
              All rugs are shipped securely with protective packaging and tracking details shared via email.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
