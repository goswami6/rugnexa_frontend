import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function RugDetailsPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState("6'x9'");

  const products = [
    {
      id: 1,
      name: "Evangeline Modern Oushak",
      price: "₹18,999",
      description:
        "A modern Oushak rug featuring soft earth tones and a peaceful palette. Hand-knotted with premium wool for durability and elegance.",
      material: "100% Hand-Knotted Wool",
      thickness: "10–12 mm",
      origin: "Handmade in India",
      craft: "Modern Oushak Weave",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKdgLI2tmpUzFEjxm4GJ4N_rO36Q7NeDVuyr3HaE0mkfOn3R1o6ma3MBijmILaQMc08Ek&usqp=CAU",
    },
    {
      id: 2,
      name: "Olive Sage Turkish Oushak",
      price: "₹22,499",
      description:
        "A luxurious sage-toned Oushak rug featuring traditional motifs and buttery-soft texture.",
      material: "Premium Wool Blend",
      thickness: "11 mm",
      origin: "Handmade in Jaipur",
      craft: "Oushak Knotting",
      image:
        "https://cdn20.pamono.com/p/g/1/5/1520763_1ureqdn8lm/turkish-beige-oushak-wool-rug-1960s-9.jpg",
    },
    {
      id: 3,
      name: "Persian Vintage Runner",
      price: "₹13,499",
      description: "A vintage-style Persian runner perfect for hallways.",
      material: "Hand-Woven Wool",
      thickness: "9 mm",
      origin: "Agra, India",
      craft: "Persian Knotting",
      image:
        "https://m.media-amazon.com/images/I/A1l5sWexMPL._AC_UF894,1000_QL80_.jpg",
    },
  ];

  // update product on id change + scroll to top
  useEffect(() => {
    const found = products.find((p) => p.id == id) || products[0];
    setProduct(found);
    // scroll to top when the product changes
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  if (!product) {
    return <h2 className="text-center py-20">Product Not Found</h2>;
  }

  const similar = products.filter((p) => p.id !== product.id);

  return (
    <div className="w-full bg-[#F4F1EE] py-16 px-6 md:px-20">
      <div className="max-w-6xl mx-auto">

        {/* TOP GRID: IMAGE + DETAILS */}
        <div className="grid md:grid-cols-2 gap-10 items-start">

          {/* IMAGE (reduced height for compact look) */}
          <div className="rounded-xl overflow-hidden shadow-xl border border-[#E9E3DA]">
            <img
              src={product.image}
              className="w-full h-[300px] md:h-[360px] object-cover"
              alt={product.name}
            />
          </div>

          {/* DETAILS */}
          <div className="space-y-6">
            {/* Badge / stock / name */}
            <div className="flex items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-[#2A3B3C] leading-tight">
                  {product.name}
                </h1>
                <p className="text-[#2A3B3C]/70 mt-2">{product.origin} • {product.craft}</p>
              </div>

              <div className="text-right">
                <div className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-sm font-semibold">
                  In Stock
                </div>
                <div className="mt-3 text-2xl font-semibold text-[#B66A4E]">
                  {product.price}
                </div>
              </div>
            </div>

            {/* short desc */}
            <p className="text-[#2A3B3C]/80 text-lg leading-relaxed">
              {product.description}
            </p>

            {/* Quick selectors */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm border">
                <label className="text-sm text-[#2A3B3C]/70">Size</label>
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="mt-2 w-full text-[#2A3B3C] py-2 outline-none"
                >
                  <option>4'x6' — Small</option>
                  <option>5'x8' — Medium</option>
                  <option>6'x9' — Large</option>
                  <option>8'x10' — XL</option>
                </select>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm border flex items-center justify-between">
                <div>
                  <label className="text-sm text-[#2A3B3C]/70">Quantity</label>
                  <div className="mt-2 flex items-center gap-3">
                    <button
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="w-9 h-9 rounded-full border text-[#2A3B3C] flex items-center justify-center"
                    >−</button>
                    <div className="min-w-[36px] text-center font-medium">{qty}</div>
                    <button
                      onClick={() => setQty((q) => q + 1)}
                      className="w-9 h-9 rounded-full border text-[#2A3B3C] flex items-center justify-center"
                    >+</button>
                  </div>
                </div>

                {/* quick actions */}
                <div className="flex flex-col items-end gap-2">
                  <button className="px-4 py-2 bg-[#B66A4E] text-white rounded-md text-sm shadow-sm hover:bg-[#9C573F] transition">
                    Add to Cart
                  </button>
                  <button className="text-sm text-[#2A3B3C]/70 hover:text-[#2A3B3C]">
                    ♥ Wishlist
                  </button>
                </div>
              </div>
            </div>

            {/* SPECIFICATIONS block (kept inside right column) */}
            <div className="bg-white rounded-xl p-5 shadow-sm border">
              <h3 className="text-lg font-semibold text-[#2A3B3C]">Quick Specs</h3>
              <ul className="mt-3 grid grid-cols-2 gap-2 text-[#2A3B3C]/80">
                <li><strong>Material:</strong> {product.material}</li>
                <li><strong>Thickness:</strong> {product.thickness}</li>
                <li><strong>Craft:</strong> {product.craft}</li>
                <li><strong>Origin:</strong> {product.origin}</li>
              </ul>
            </div>
          </div>
        </div>

        {/* CARE INSTRUCTIONS — full width under the two-column grid */}
        <div className="mt-10 bg-white rounded-xl p-6 shadow-md border">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 items-start">
            <div>
              <h3 className="text-2xl font-semibold text-[#2A3B3C]">Care & Maintenance</h3>
              <p className="mt-3 text-[#2A3B3C]/80">
                Keep your rug looking beautiful for years — simple daily & seasonal care goes a long way.
              </p>

              <ul className="mt-4 space-y-2 text-[#2A3B3C]/75">
                <li>• Vacuum regularly on low suction (no beater bar).</li>
                <li>• Avoid prolonged direct sunlight to preserve colours.</li>
                <li>• Rotate the rug every 4–6 months for even wear.</li>
                <li>• For spills, blot immediately with a clean cloth. Avoid rubbing.</li>
                <li>• Professional deep cleaning once a year is recommended.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-[#2A3B3C]">Shipping & Returns</h3>
              <p className="mt-3 text-[#2A3B3C]/80">
                Fast & secure pan-India delivery. Free returns within 7 days on eligible products. Packaging and inspection are included.
              </p>

              <div className="mt-4 grid gap-2 text-sm">
                <div className="inline-flex items-center gap-3">
                  <span className="inline-block w-10 h-10 rounded-lg bg-[#FFF4EE] flex items-center justify-center text-[#B66A4E] font-bold">₹</span>
                  <div>
                    <div className="font-medium">Shipping</div>
                    <div className="text-[#2A3B3C]/70">Flat ₹199 (orders under ₹10,000). Free over ₹10,000.</div>
                  </div>
                </div>

                <div className="inline-flex items-center gap-3">
                  <span className="inline-block w-10 h-10 rounded-lg bg-[#F0FFF4] flex items-center justify-center text-emerald-600 font-bold">✓</span>
                  <div>
                    <div className="font-medium">Quality Check</div>
                    <div className="text-[#2A3B3C]/70">Each rug undergoes a final inspection before dispatch.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SIMILAR PRODUCTS */}
        <div className="max-w-6xl mx-auto mt-12">
          <h2 className="text-2xl md:text-3xl font-bold text-[#2A3B3C] mb-6">
            You May Also Like
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {similar.map((rug) => (
              <Link key={rug.id} to={`/rug/${rug.id}`}>
                <div className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-2xl transition cursor-pointer">
                  <div className="h-[180px] overflow-hidden">
                    <img
                      src={rug.image}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                      alt={rug.name}
                    />
                  </div>

                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-[#2A3B3C]">
                      {rug.name}
                    </h3>
                    <p className="text-[#B66A4E] font-medium mt-2">
                      {rug.price}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
