import React from 'react'
import RugSampleGallery from './RugSampleGallery'
import SampleOrderingSteps from './SampleOrderingSteps'
import CTASection from './CTASection'

const Samples = () => {
  return (
    <>
    <section
  className="w-full py-28 px-6 md:px-20 bg-cover bg-center relative"
  style={{
    backgroundImage:
      "url('https://m.media-amazon.com/images/I/81Z89eJK1wL._AC_UF1000,1000_QL80_.jpg')", // subtle rug texture
  }}
>
  {/* Soft overlay */}
  <div className="absolute inset-0 bg-[#F4F1EE]/70 backdrop-blur-[2px]"></div>

  {/* Content */}
  <div className="relative max-w-4xl mx-auto text-center">
    <h1 className="text-4xl md:text-5xl font-bold text-[#2A3B3C] drop-shadow-sm">
      Experience the Quality Before You Buy
    </h1>

    <p className="mt-6 text-lg text-[#2A3B3C]/80 leading-relaxed">
      Order small rug samples to see the exact{" "}
      <span className="font-semibold text-[#A67C52]">color, texture,</span> and{" "}
      <span className="font-semibold text-[#A67C52]">weave</span> in your home’s
      natural lighting. Perfect for making confident decisions.
    </p>

    <a
      href="#order"
      className="inline-block mt-10 px-8 py-4 bg-[#A67C52] text-white font-semibold text-lg rounded-full shadow-lg hover:bg-[#8C6238] transition-all duration-300"
    >
      Order Samples Now
    </a>
  </div>
</section>

<SampleOrderingSteps />
<RugSampleGallery />
<CTASection />

    
    </>
  )
}

export default Samples