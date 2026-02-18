"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export default function OverviewSection({ sections }) {
    return (
        <section className="py-32 bg-[#fafafa] overflow-hidden">
            <div className="max-w-screen-2xl mx-auto px-6 lg:px-20 space-y-40">
                {sections.map((section, idx) => (
                    <SectionRow key={idx} section={section} index={idx} />
                ))}
            </div>
        </section>
    );
}

function SectionRow({ section, index }) {
    const container = useRef(null);
    const isImageLeft = section.imagePosition === "left";

    // Subtle parallax for images
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start end", "end start"],
    });
    const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

    return (
        <div
            ref={container}
            className={`flex flex-col lg:flex-row items-center gap-16 lg:gap-24 ${isImageLeft ? "" : "lg:flex-row-reverse"
                }`}
        >
            {/* Image Container with Floating Element */}
            <div className="relative w-full lg:w-1/2 group">
                <motion.div
                    style={{ y }}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    viewport={{ once: true }}
                    className="relative aspect-[4/5] md:aspect-[16/10] overflow-hidden rounded-2xl shadow-2xl shadow-black/5"
                >
                    <Image
                        src={section.image}
                        alt={section.title}
                        fill
                        className="object-cover scale-105 group-hover:scale-100 transition-transform duration-1000 ease-out grayscale hover:grayscale-0"
                    />
                    {/* Subtle Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none" />
                </motion.div>

                {/* Decorative Floating Card - Adds "Premium" Depth */}
                <motion.div
                    initial={{ opacity: 0, x: isImageLeft ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    viewport={{ once: true }}
                    className={`absolute -bottom-6 ${isImageLeft ? "-right-6" : "-left-6"
                        } hidden md:block bg-white/80 backdrop-blur-xl p-8 rounded-xl border border-white/50 shadow-xl max-w-[200px]`}
                >
                    <div className="h-1 w-8 bg-red-600 mb-4" />
                    <p className="text-[10px] font-bold tracking-[0.2em] text-black uppercase leading-tight">
                        Certified Safety Solutions
                    </p>
                </motion.div>
            </div>

            {/* Text Content */}
            <div className="w-full lg:w-1/2 space-y-8">
                <div className="space-y-4">
                    {section.subtitle && (
                        <motion.span
                            initial={{ opacity: 0, tracking: "0.1em" }}
                            whileInView={{ opacity: 1, tracking: "0.3em" }}
                            transition={{ duration: 1 }}
                            viewport={{ once: true }}
                            className="inline-block text-red-600 font-bold text-xs uppercase"
                        >
                            {section.subtitle}
                        </motion.span>
                    )}

                    <h2 className="text-4xl md:text-6xl font-light tracking-tight text-[#111111] leading-[1.1]">
                        {section.title.split(" ").map((word, i) => (
                            <span key={i} className={i === 1 ? "italic font-serif block md:inline" : "font-black"}>
                                {word}{" "}
                            </span>
                        ))}
                    </h2>
                </div>

                <div className="relative pl-8 border-l border-gray-200">
                    <p className="text-gray-500 text-lg md:text-xl leading-relaxed font-light italic">
                        {section.description}
                    </p>

                    {section.highlight && (
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: "100%" }}
                            transition={{ delay: 0.8, duration: 1 }}
                            viewport={{ once: true }}
                            className="mt-6 pt-6 border-t border-gray-100"
                        >
                            <p className="text-red-600 font-bold uppercase text-sm tracking-widest flex items-center gap-3">
                                <span className="h-px w-8 bg-red-600" />
                                {section.highlight}
                            </p>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
}