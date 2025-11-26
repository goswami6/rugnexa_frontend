"use client";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function ContactPage() {
  return (
   <>
    <section className="bg-cream min-h-screen py-24 px-6">
      
      {/* Page Heading */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-charcoal">
          Contact Us
        </h2>
        <div className="w-20 h-1 bg-terracotta mx-auto mt-4 rounded-full"></div>
        <p className="mt-6 text-olive max-w-xl mx-auto">
          Have questions? Need assistance? Our team is here to help you choose the perfect rug.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14">
        
        {/* LEFT — Contact Details */}
        <div className="bg-white p-10 rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-terracotta/20">
          <h3 className="text-2xl font-semibold text-charcoal mb-6">
            Get in Touch
          </h3>

          <ul className="space-y-6 text-charcoal/80">
            <li className="flex items-center gap-4">
              <FaPhoneAlt className="text-terracotta text-xl" />
              <span className="text-lg">+91 98765 43210</span>
            </li>

            <li className="flex items-center gap-4">
              <FaEnvelope className="text-terracotta text-xl" />
              <span className="text-lg">support@yourrugbrand.com</span>
            </li>

            <li className="flex items-center gap-4">
              <FaMapMarkerAlt className="text-terracotta text-xl" />
              <span className="text-lg">
                123 Handloom Street, Jaipur, Rajasthan, India
              </span>
            </li>
          </ul>

          <div className="mt-10">
            <h4 className="text-xl font-semibold text-charcoal mb-4">
              Business Hours
            </h4>
            <p className="text-olive">Monday – Saturday: 9:00 AM – 7:00 PM</p>
            <p className="text-olive">Sunday: Closed</p>
          </div>
        </div>

        {/* RIGHT — Contact Form */}
        <div className="bg-white p-10 rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-terracotta/20">
          <h3 className="text-2xl font-semibold text-charcoal mb-6">
            Send Us a Message
          </h3>

          <form className="space-y-5">
            <div>
              <label className="text-charcoal font-medium">Name</label>
              <input
                type="text"
                className="w-full mt-2 p-3 rounded-lg bg-cream border border-terracotta/30 text-charcoal focus:outline-none focus:border-terracotta"
                placeholder="Your Name"
              />
            </div>

            <div>
              <label className="text-charcoal font-medium">Email</label>
              <input
                type="email"
                className="w-full mt-2 p-3 rounded-lg bg-cream border border-terracotta/30 text-charcoal focus:outline-none focus:border-terracotta"
                placeholder="Your Email"
              />
            </div>

            <div>
              <label className="text-charcoal font-medium">Message</label>
              <textarea
                rows="5"
                className="w-full mt-2 p-3 rounded-lg bg-cream border border-terracotta/30 text-charcoal focus:outline-none focus:border-terracotta"
                placeholder="How can we help you?"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-tealdeep text-white py-3 rounded-full font-semibold hover:bg-charcoal transition"
            >
              Send Message →
            </button>
          </form>
        </div>
      </div>

      {/* GOOGLE MAP */}
      <div className="max-w-6xl mx-auto mt-20 rounded-3xl overflow-hidden shadow-lg border border-terracotta/20">
        <iframe
          className="w-full h-80"
          loading="lazy"
          allowFullScreen
          src="https://www.google.com/maps/embed?pb="
        ></iframe>
      </div>
    </section>

    {/* EXTRA SUPPORT SECTION */}
<section className="mt-24 bg-white py-20">
  <div className="text-center mb-14">
    <h2 className="text-3xl md:text-4xl font-bold text-charcoal">
      Need Quick Assistance?
    </h2>
    <p className="text-olive mt-3 max-w-2xl mx-auto">
      Whether you need help choosing a rug sample or want a fully customized design, our team is ready to assist you.
    </p>
  </div>

  <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 px-6">

    {/* SAMPLE ORDER CONTACT */}
    <div className="bg-cream rounded-3xl p-10 shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-terracotta/20">
      <h3 className="text-2xl font-semibold text-charcoal mb-4">
        Sample Order Support
      </h3>
      <p className="text-charcoal/80 mb-6">
        Need help with requesting samples, delivery timelines, or selecting materials? Our team will guide you through everything.
      </p>

      <ul className="space-y-3 text-charcoal/80 mb-6">
        <li>✔ Assistance with fabric/material selection</li>
        <li>✔ Help placing a sample request</li>
        <li>✔ Order tracking support</li>
      </ul>

      <a
        href="tel:+919876543210"
        className="inline-block bg-terracotta text-white px-8 py-3 rounded-full font-semibold hover:bg-burnt transition"
      >
        Call for Sample Help →
      </a>
    </div>

    {/* CUSTOM RUG CONTACT */}
    <div className="bg-cream rounded-3xl p-10 shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-terracotta/20">
      <h3 className="text-2xl font-semibold text-charcoal mb-4">
        Custom Rug Inquiries
      </h3>
      <p className="text-charcoal/80 mb-6">
        Want a rug in a custom color, size, logo, or pattern? Our artisans can craft a rug uniquely made for your space.
      </p>

      <ul className="space-y-3 text-charcoal/80 mb-6">
        <li>✔ Custom sizing & shapes</li>
        <li>✔ Custom logo & branding rugs</li>
        <li>✔ Custom colors & patterns</li>
        <li>✔ Personalized design consultation</li>
      </ul>

      <a
        href="mailto:support@yourrugbrand.com"
        className="inline-block bg-tealdeep text-white px-8 py-3 rounded-full font-semibold hover:bg-charcoal transition"
      >
        Start Custom Rug Project →
      </a>
    </div>

  </div>
</section>
   
   </>

  );
}
