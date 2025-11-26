import React, { useRef, useEffect, useState } from "react";

export default function ServicesSlider() {
    const sliderRef = useRef(null);
    const autoplayRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(true);

    const services = [
        {
            title: "Custom Rug Making",
            text: "Hand-knotted rugs made to your size, color, and style.",
            image:
                "https://custom-rugs.org/wp-content/uploads/2024/09/Worker-Making-Custom-Tufted-Rug.jpg",
            icon: "🧵",
            link: "/about",
        },
        {
            title: "Rug Cleaning & Restoration",
            text: "Deep clean and restore the life of your heirloom rugs.",
            image:
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStTV_3_Zim1AphCF-1YuF9uKk6u86aWA2SaQ&s",
            icon: "🧼",
            link: "/about",
        },
        {
            title: "Made To Order",
            text: "Choose your palette and we’ll craft your perfect rug.",
            image:
                "https://www.rugnews.com/Uploads/public/images/Articles/article-image/Rugs_USA_New_Custom_Rugs.jpeg",
            icon: "🎨",
            link: "/about",
        },
        {
            title: "Worldwide Shipping",
            text: "Secure packing and fast shipping across the USA & beyond.",
            image:
                "https://dfreight.org/wp-content/uploads/2023/08/An-Ultimate-Guide-to-Shipping-Rugs-and-Carpets-DFreight.jpg",
            icon: "🚚",
            link: "/about",
        },
        {
            title: "Rug Repair & Refringe",
            text: "Expert repairs to keep your rug looking beautiful for generations.",
            image:
                "https://carpetsofkashmir.com/wp-content/uploads/2018/11/trimming-of-carpet.jpg",
            icon: "🪡",
            link: "/about",
        },
    ];

    // autoplay
    useEffect(() => {
        const slider = sliderRef.current;
        if (!slider) return;

        const play = () => {
            const maxScroll = slider.scrollWidth - slider.clientWidth;
            if (slider.scrollLeft >= maxScroll - 10) {
                slider.scrollTo({ left: 0, behavior: "smooth" });
            } else {
                slider.scrollBy({ left: slider.clientWidth * 0.7, behavior: "smooth" });
            }
        };

        autoplayRef.current = setInterval(() => {
            if (isPlaying) play();
        }, 3000);

        return () => clearInterval(autoplayRef.current);
    }, [isPlaying]);

    // pause on hover
    useEffect(() => {
        const slider = sliderRef.current;
        if (!slider) return;

        const onEnter = () => setIsPlaying(false);
        const onLeave = () => setIsPlaying(true);

        slider.addEventListener("mouseenter", onEnter);
        slider.addEventListener("mouseleave", onLeave);

        return () => {
            slider.removeEventListener("mouseenter", onEnter);
            slider.removeEventListener("mouseleave", onLeave);
        };
    }, []);

    const next = () => sliderRef.current?.scrollBy({ left: 350, behavior: "smooth" });
    const prev = () => sliderRef.current?.scrollBy({ left: -350, behavior: "smooth" });

    return (
        <>
            <section className="relative overflow-hidden z-0">

                {/* SINGLE DARK PREMIUM BACKGROUND */}
                <div className="absolute inset-0 bg-[#2A3B3C] pointer-events-none" />

                {/* LIGHT TEXTURE USING LOGO */}
                <div
                    className="absolute inset-0 bg-[url('/mnt/data/RUGNEXA Logo.jpg')] opacity-10 bg-cover bg-center mix-blend-overlay pointer-events-none"
                />

                <div className="relative max-w-[1300px] mx-auto px-6 md:px-10 py-20">

                    <div className="flex flex-col lg:flex-row gap-12 items-start">

                        {/* LEFT SECTION */}
                        <div className="lg:w-1/3">
                            <span className="inline-block px-3 py-1 rounded-full bg-burnt text-cream text-sm font-semibold">
                                SERVICES
                            </span>

                            <h2 className="mt-6 text-3xl md:text-4xl font-bold text-cream leading-tight">
                                We provide the best rug services for you
                            </h2>

                            <p className="mt-4 text-cream/80">
                                From custom weaving to expert restoration — our artisans deliver heirloom quality and personalized care.
                            </p>

                            <div className="mt-6">
                                <a
                                    href="/about"
                                    className="inline-flex items-center gap-3 px-5 py-3 rounded-md bg-burnt text-cream font-semibold shadow hover:bg-terracotta transition"
                                >
                                    View All Services
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24">
                                        <path d="M5 12h14" stroke="#F2E8D5" strokeWidth="2" />
                                        <path d="M12 5l7 7-7 7" stroke="#F2E8D5" strokeWidth="2" />
                                    </svg>
                                </a>
                            </div>
                        </div>

                        {/* RIGHT SLIDER */}
                        {/* RIGHT SLIDER */}
                        <div className="lg:w-2/3 relative">

                            {/* SCROLL AREA */}
                            <div
                                ref={sliderRef}
                                className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar py-2"
                            >

                                {services.map((s, i) => (
                                    <article
                                        key={i}
                                        className="group relative min-w-[320px] md:min-w-[360px] rounded-2xl shadow-md overflow-hidden cursor-pointer bg-white"
                                    >
                                        {/* IMAGE */}
                                        <div className="relative h-56 md:h-64">
                                            <img
                                                src={s.image}
                                                alt={s.title}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            />

                                            {/* DARK HOVER OVERLAY */}
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                            {/* TEXT + BUTTON ON HOVER */}
                                            <div className="absolute inset-0 flex flex-col justify-end p-5 opacity-0 translate-y-6 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">

                                                <h3 className="text-lg font-semibold text-cream drop-shadow-md">
                                                    {s.title}
                                                </h3>

                                                <p className="mt-1 text-sm text-cream/90 drop-shadow">
                                                    {s.text}
                                                </p>

                                                <a
                                                    href={s.link}
                                                    className="inline-block mt-3 px-4 py-2 rounded-md bg-burnt text-cream font-medium hover:bg-terracotta transition"
                                                >
                                                    Service Details
                                                </a>

                                            </div>
                                        </div>
                                    </article>
                                ))}

                            </div>

                            {/* DRAG HINT */}
                            <div className="hidden md:flex items-center gap-2 mt-4 text-sm text-cream/60">
                                <span>⇆</span>
                                <span>Drag to explore services</span>
                            </div>

                        </div>



                    </div>

                </div>


            </section>


            <section className="relative w-full py-14  overflow-hidden -mt-23 z-10">

                {/* BACKGROUND TEXTURE */}
                {/* <div
                    className="absolute inset-0 opacity-20 bg-cover bg-center"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1600166898405-da9535204843?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
                    }}
                ></div> */}

                <div className="relative max-w-[1300px] mx-auto px-6 md:px-12">

                    <div className="bg-burnt rounded-xl shadow-xl flex flex-col md:flex-row items-center justify-between p-10 md:p-12 gap-8">

                        {/* LEFT TEXT */}
                        <div className="flex-1 text-left">
                            <h2 className="text-3xl md:text-4xl font-bold text-cream mb-3">
                                Get a Professional Service
                            </h2>

                            <p className="text-cream/85 text-lg leading-relaxed max-w-xl">
                                Laminate flooring is a type of synthetic flooring designed
                                to look like hardwood, tile, or other natural materials.
                            </p>
                        </div>

                        {/* RIGHT SIDE — PHONE BOX */}
                        <div className="flex items-center gap-4 bg-white text-charcoal px-6 py-4 rounded-full shadow-lg">
                            {/* Phone Icon */}
                            <div className="w-14 h-14 rounded-full bg-burnt flex items-center justify-center text-cream text-3xl shadow-md">
                                📞
                            </div>

                            {/* Number */}
                            <div className="text-xl font-semibold tracking-wide">
                                +91 3060 420 001
                            </div>
                        </div>
                    </div>

                </div>
            </section>
        </>
    );
}
