"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function IndustriesDetailsHero({ data }) {

    return (
        <section className="relative w-full h-[90vh] min-h-[700px] flex items-center overflow-hidden bg-black">
            {/* Background Image with Ken Burns Effect */}
            <motion.div
                initial={{ scale: 1.1, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="absolute inset-0"
            >
                <Image
                    src={data.backgroundImage}
                    alt={data.industry}
                    fill
                    priority
                    className="object-cover object-center"
                />
                {/* Multi-layered Overlay for Premium Depth */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
            </motion.div>

            <div className="relative max-w-7xl mx-auto px-6 lg:px-12 w-full">
                <div className="max-w-3xl">
                    {/* Animated Accent Line & Subtitle */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="flex items-center gap-3 mb-6"
                    >
                        <span className="w-12 h-[2px] bg-red-600" />
                        <p className="text-red-500 uppercase tracking-[0.3em] text-sm font-bold">
                            {data.industry}
                        </p>
                    </motion.div>

                    {/* Main Title */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7, duration: 0.8 }}
                        className="text-5xl md:text-7xl font-light text-white leading-[1.1] mb-8"
                    >
                        {data.title} <br />
                        <span className="font-bold italic">{data.subTitle || "at the"}</span>{" "}
                        <span className="font-bold text-red-600">{data.highlight}</span>
                    </motion.h1>

                    {/* Description with Glassmorphism touch */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.9, duration: 0.8 }}
                        className="backdrop-blur-sm bg-white/5 border-l-2 border-red-600/30 p-6 md:p-8"
                    >
                        <p className="text-gray-200 text-lg md:text-xl leading-relaxed max-w-xl">
                            {data.description}
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Modern Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-white/40 text-[10px] uppercase tracking-widest">Scroll</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-red-600 to-transparent" />
            </motion.div>
        </section>
    );
}
