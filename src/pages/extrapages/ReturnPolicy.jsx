"use client";

export default function ReturnPolicyPage() {
  return (
    <section className="bg-cream min-h-screen py-24 px-6">
      
      {/* Heading */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-charcoal">
          Return & Refund Policy
        </h1>
        <div className="w-24 h-1 bg-terracotta mx-auto mt-4 rounded-full"></div>
        <p className="mt-6 text-olive max-w-2xl mx-auto">
          We want every customer to feel confident and satisfied with their purchase.
          Here’s everything you need to know about our return and refund process.
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Section 1 */}
        <div className="bg-white p-8 rounded-3xl shadow-[0_6px_20px_rgba(0,0,0,0.06)] border border-terracotta/20">
          <h2 className="text-2xl font-semibold text-charcoal mb-4">1. Eligibility for Returns</h2>
          <p className="text-charcoal/80 leading-relaxed">
            We accept returns for full-size rugs within <span className="font-semibold text-charcoal">7 days</span> of delivery,
            provided the item is unused, unwashed, undamaged, and in its original packaging.
          </p>
        </div>

        {/* Section 2 */}
        <div className="bg-white p-8 rounded-3xl shadow-[0_6px_20px_rgba(0,0,0,0.06)] border border-terracotta/20">
          <h2 className="text-2xl font-semibold text-charcoal mb-4">2. What Cannot Be Returned</h2>
          <ul className="text-charcoal/80 leading-relaxed list-disc list-inside space-y-2">
            <li>Custom designed rugs (custom size, pattern, logo, or color)</li>
            <li>Clearance sale items</li>
            <li>Used or damaged rugs</li>
            <li>Rugs without original packaging</li>
          </ul>
        </div>

        {/* Section 3 */}
        <div className="bg-white p-8 rounded-3xl shadow-[0_6px_20px_rgba(0,0,0,0.06)] border border-terracotta/20">
          <h2 className="text-2xl font-semibold text-charcoal mb-4">3. Return Process</h2>
          <ol className="text-charcoal/80 leading-relaxed list-decimal list-inside space-y-2">
            <li>Contact us at <span className="font-semibold">support@yourrugbrand.com</span> within 7 days.</li>
            <li>Share images of the rug and packaging for approval.</li>
            <li>Once approved, we will arrange pickup from your address.</li>
            <li>The rug must be packed securely before pickup.</li>
          </ol>
        </div>

        {/* Section 4 */}
        <div className="bg-white p-8 rounded-3xl shadow-[0_6px_20px_rgba(0,0,0,0.06)] border border-terracotta/20">
          <h2 className="text-2xl font-semibold text-charcoal mb-4">4. Refunds</h2>
          <p className="text-charcoal/80 leading-relaxed">
            Once the rug is received and inspected, refunds are initiated within 
            <span className="font-semibold"> 5–7 working days</span>.  
            Refunds are processed to the original payment method.
          </p>
        </div>

        {/* Section 5 */}
        <div className="bg-white p-8 rounded-3xl shadow-[0_6px_20px_rgba(0,0,0,0.06)] border border-terracotta/20">
          <h2 className="text-2xl font-semibold text-charcoal mb-4">5. Sample Returns</h2>
          <p className="text-charcoal/80 leading-relaxed">
            Rug samples are <span className="font-semibold">not returnable</span>.  
            However, sample fees are fully refundable when you place a custom or full-size rug order.
          </p>
        </div>

        {/* Section 6 */}
        <div className="bg-white p-8 rounded-3xl shadow-[0_6px_20px_rgba(0,0,0,0.06)] border border-terracotta/20">
          <h2 className="text-2xl font-semibold text-charcoal mb-4">6. Exchanges</h2>
          <p className="text-charcoal/80 leading-relaxed">
            Exchanges are available only for defective or damaged items.  
            You must report this within <span className="font-semibold">48 hours of delivery</span>.
          </p>
        </div>

        {/* Section 7 */}
        <div className="bg-white p-8 rounded-3xl shadow-[0_6px_20px_rgba(0,0,0,0.06)] border border-terracotta/20">
          <h2 className="text-2xl font-semibold text-charcoal mb-4">7. Cancellation Policy</h2>
          <p className="text-charcoal/80 leading-relaxed">
            Orders can be cancelled within <span className="font-semibold">24 hours</span> of purchase.  
            Custom rug orders cannot be cancelled once production begins.
          </p>
        </div>

        {/* Section 8 */}
        <div className="bg-white p-8 rounded-3xl shadow-[0_6px_20px_rgba(0,0,0,0.06)] border border-terracotta/20">
          <h2 className="text-2xl font-semibold text-charcoal mb-4">8. Contact for Returns</h2>
          <p className="text-charcoal/80 leading-relaxed">
            For any questions or return requests, reach out to us at:
          </p>
          <p className="mt-3 text-charcoal font-semibold">
            📩 support@yourrugbrand.com  
            <br />
            📞 +91 98765 43210
          </p>
        </div>

      </div>
    </section>
  );
}
