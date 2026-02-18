"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { HiArrowLongRight } from "react-icons/hi2"; // More elegant arrow

export default function ProductsHero({ data }) {
    const { backgroundImage, breadcrumb, title, subtitle, description, ctaLabel, ctaHref } = data;

    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 300]);

    return (
        <section className="relative w-full h-[90vh] min-h-[700px] flex items-center overflow-hidden bg-[#0a0a0a] text-white">

            {/* Background with Parallax & Overlay */}
            <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
                <div
                    className="absolute inset-0 bg-cover bg-center scale-110"
                    style={{ backgroundImage: `url('${backgroundImage}')` }}
                />
                {/* Multi-stage overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
            </motion.div>

            <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-6 lg:px-20">
                <div className="max-w-4xl">

                    {/* Breadcrumb - Minimalist style */}
                    <nav className="flex items-center gap-4 mb-8">
                        {breadcrumb.map((item, idx) => (
                            <div key={idx} className="flex items-center gap-4">
                                <Link
                                    href="#"
                                    className={`text-[11px] uppercase tracking-[0.3em] font-medium transition-all ${item.active ? "text-red-500" : "text-white/40 hover:text-white"
                                        }`}
                                >
                                    {item.label}
                                </Link>
                                {idx !== breadcrumb.length - 1 && (
                                    <span className="w-1 h-1 rounded-full bg-white/20" />
                                )}
                            </div>
                        ))}
                    </nav>

                    {/* Title - Editorial Typography */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <h1 className="text-6xl md:text-8xl font-light leading-[1.1] tracking-tighter mb-8">
                            {title} <br />
                            <span className="font-serif italic text-red-500 font-normal">{subtitle}</span>
                        </h1>
                    </motion.div>

                    {/* Description - Refined width and line height */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4, duration: 1 }}
                        className="text-white/60 text-lg md:text-xl max-w-xl leading-relaxed mb-12 font-light border-l border-red-500/30 pl-8"
                    >
                        {description}
                    </motion.p>

                    {/* Premium CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                    >
                        <Link
                            href={ctaHref}
                            className="group relative inline-flex items-center gap-8 py-4 px-2 overflow-hidden"
                        >
                            <div className="relative z-10 flex items-center gap-4">
                                <span className="text-sm font-bold uppercase tracking-[0.2em]">{ctaLabel}</span>
                                <div className="p-3 bg-red-600 rounded-full group-hover:scale-110 transition-transform duration-500">
                                    <HiArrowLongRight className="text-xl text-white group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                            {/* Animated underline */}
                            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/20">
                                <div className="h-full w-0 bg-red-500 group-hover:w-full transition-all duration-700 ease-in-out" />
                            </div>
                        </Link>
                    </motion.div>
                </div>
            </div>

            {/* Decorative Sidebar Element */}
            <div className="absolute right-12 bottom-12 hidden lg:flex flex-col items-center gap-8">
                <span className="rotate-90 text-[10px] tracking-[0.5em] uppercase text-white/30 whitespace-nowrap origin-center">
                    Est. Since 1998
                </span>
                <div className="w-[1px] h-24 bg-gradient-to-b from-red-500 to-transparent" />
            </div>

            {/* Modern Glass Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block"
            >
                <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent" />
            </motion.div>
        </section>
    );
}