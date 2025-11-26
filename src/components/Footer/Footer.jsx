import React from "react";
import {
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa";

export default function PremiumFooter() {
  return (
    <footer className="w-full bg-[#2A3B3C] text-cream pt-20 pb-10">
      <div className="max-w-[1400px] mx-auto px-6">

        {/* TOP GRID */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-16">

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
           <ul className="space-y-3 text-cream/80">
  <li>
    <a href="/return-policy" className="hover:text-burnt transition">
      Return Policy
    </a>
  </li>

  <li>
    <a href="/faqs" className="hover:text-burnt transition">
      FAQs
    </a>
  </li>

  <li>
    <a href="/made-to-order" className="hover:text-burnt transition">
      Made To Order
    </a>
  </li>

  <li>
    <a href="/contact" className="hover:text-burnt transition">
      Contact Us
    </a>
  </li>
</ul>

          </div>

          {/* BUYING RUGS */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Buying Rugs</h3>
            <p className="text-cream/80 leading-relaxed">
              All rugs are uniquely handwoven and may contain natural variations.
              Colors may vary in different lighting. Feel free to ask us any questions!
            </p>
          </div>

          {/* HEAR FROM YOU */}
          <div>
            <h3 className="text-xl font-semibold mb-4">We would love to hear from you!</h3>
            <p className="text-cream/80 leading-relaxed">
              We are a premium rug store providing high-quality handmade rugs across
              India. Contact us for weave, color, or size guidance.
            </p>
          </div>

          {/* NEWSLETTER */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              Sign Up to Get Free Shipping on Your First Order
            </h3>

            <form className="flex items-center bg-white rounded-full overflow-hidden shadow-md">
              <input
                type="email"
                placeholder="Email"
                className="flex-1 px-4 py-3 text-charcoal outline-none"
                required
              />
              <button
                type="submit"
                className="bg-burnt text-cream px-5 py-3 hover:bg-terracotta transition"
              >
                →
              </button>
            </form>

            {/* SOCIAL ICONS */}
            <div className="flex gap-4 mt-6">
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-burnt rounded-full hover:bg-terracotta transition">
                <FaFacebookF />
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-burnt rounded-full hover:bg-terracotta transition">
                <FaInstagram />
              </a>
            </div>
          </div>

        </div>

        {/* PAYMENT METHODS */}
        <div className="flex flex-wrap gap-4 items-center justify-center py-8 border-t border-cream/20">
          <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg" className="h-8" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/b/b7/MasterCard_Logo.svg" className="h-8" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/a/a4/Paypal_2014_logo.png" className="h-8" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Apple_Pay_logo.svg/1280px-Apple_Pay_logo.svg.png" className="h-8" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/5f/Google_Pay_Logo.svg" className="h-8" />
        </div>

        {/* BOTTOM FOOTER */}
        <div className="text-center mt-4 text-cream/70 text-sm">
          © 2025, <span className="text-burnt font-medium">Your Rug Brand</span>. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}
