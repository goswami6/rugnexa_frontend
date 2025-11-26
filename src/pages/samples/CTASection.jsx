export default function CTASection() {
  return (
    <section className="relative py-20 bg-[#6B5A39] overflow-hidden">

      {/* Decorative soft pattern */}
      <div className="absolute inset-0 opacity-50 
      bg-[url('https://sapanacarpetmats.com/cdn/shop/articles/Runner_Rugs_for_Home.jpg?v=1696849387')] bg-cover bg-center"></div>

      <div className="container mx-auto px-6 relative z-10 text-center max-w-3xl">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-cream mb-6 leading-tight">
          Experience the Quality Before You Buy
        </h2>

        {/* Subtext */}
        <p className="text-cream/80 text-lg mb-10 leading-relaxed">
          Get premium rug samples delivered to your home. 
          Feel the texture, check the colors, and choose the perfect rug with confidence.
        </p>

        {/* CTA Button */}
        <button
          className="px-10 py-4 bg-cream text-charcoal text-lg font-semibold rounded-full 
          shadow-lg hover:bg-[#EADCC4] hover:shadow-[0_8px_25px_rgba(242,232,213,0.35)]
          transition-all duration-300"
        >
          Request a Rug Sample →
        </button>
      </div>
    </section>
  );
}
