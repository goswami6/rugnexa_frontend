import React, { useState } from "react";
import { Search, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "../../assets/logo1.jpg";


export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white text-[#A68A75] w-full shadow-sm sticky top-0 z-50 border-b border-[#E6DCCF]">
      <div className="max-w-[1300px] mx-auto flex items-center justify-between py-4 px-4">
        
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
  <img
    src={Logo}   // <-- yaha apna logo path lagao
    alt="RUGNEXA Logo"
    className="h-15 w-auto object-contain"
  />
  {/* <span className="text-2xl font-bold tracking-wide text-[#A68A75]">
    RUGNEXA
  </span> */}
</a>


        {/* Desktop Menu */}
       <nav className="hidden md:flex items-center gap-10 text-[15px] font-medium">
  <Link to="/" className="hover:text-[#B66A4E] transition">
    Home
  </Link>

  <Link to="/shop" className="hover:text-[#B66A4E] transition">
    Shop Rugs
  </Link>

  <Link to="/made-to-order" className="hover:text-[#B66A4E] transition">
    Made To Order
  </Link>

  <Link to="/samples" className="hover:text-[#B66A4E] transition">
    Samples
  </Link>

  <Link to="/about" className="hover:text-[#B66A4E] transition">
    About
  </Link>
</nav>


        {/* Icons */}
        <div className="hidden md:flex items-center gap-6">
  <button className="hover:text-[#B66A4E] transition">
    <Search size={22} strokeWidth={1.8} />
  </button>

  <button className="hover:text-[#B66A4E] transition">
    <ShoppingBag size={22} strokeWidth={1.8} />
  </button>
</div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-3xl text-[#A68A75]"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white text-[#A68A75] px-4 py-4 flex flex-col gap-4 text-[16px] border-b border-[#E6DCCF]">
          <a href="#" className="hover:text-[#B66A4E] transition">Home</a>
          <a href="#" className="hover:text-[#B66A4E] transition">Shop Rugs</a>
          <a href="#" className="hover:text-[#B66A4E] transition">Made To Order</a>
          <a href="#" className="hover:text-[#B66A4E] transition">Samples</a>
          <a href="#" className="hover:text-[#B66A4E] transition">About Us</a>

          <div className="flex gap-6 pt-2">
            <button className="hover:text-[#B66A4E] transition text-xl">🔍</button>
            <button className="hover:text-[#B66A4E] transition text-xl">🛒</button>
          </div>
        </div>
      )}
    </header>
  );
}
