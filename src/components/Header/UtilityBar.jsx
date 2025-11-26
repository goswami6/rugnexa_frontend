import React from "react";

export default function UtilityBar() {
  return (
    <div className="w-full bg-burnt text-cream border-b-2 border-terracotta py-2 overflow-hidden">
      <div className="max-w-[1300px] mx-auto text-center px-4">
        <p className="text-sm md:text-base tracking-wide font-medium">
          Enjoy low-cost shipping! ₹799 for small orders, ₹1,999 for large rug orders across India.
        </p>
      </div>
    </div>
  );
}
