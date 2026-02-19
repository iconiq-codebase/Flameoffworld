"use client";

import { motion } from "framer-motion";

export default function BlogsHero() {
    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 },
    };

    const stats = [
        { label: "Articles", value: "120+" },
        { label: "Industries Covered", value: "15" },
        { label: "Countries", value: "8+" },
    ];

    return (
        <section className="relative h-[90vh] min-h-[700px] bg-[#050505] text-white overflow-hidden flex items-center">
            {/* 1. Enhanced Background with Parallax Effect */}
            <motion.div
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="absolute inset-0 bg-cover bg-center opacity-30 grayscale hover:grayscale-0 transition-all duration-1000"
                style={{ backgroundImage: "url('/images/blogs-page/hero-section/hero.png')" }}
            />

            {/* 2. Gradient Mesh for "Premium" Depth */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-red-900/20 via-transparent to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/60 to-[#050505]" />

            <div className="relative max-w-7xl mx-auto px-6 lg:px-12 w-full grid lg:grid-cols-2 gap-12 items-center">

                <motion.div
                    initial="initial"
                    animate="animate"
                    transition={{ staggerChildren: 0.15 }}
                >
                    {/* Animated Accent Line & Label */}
                    <motion.div variants={fadeInUp} className="flex items-center gap-3 mb-6">
                        <div className="h-[1px] w-12 bg-red-600" />
                        <span className="text-red-500 font-bold text-xs uppercase tracking-[0.5em]">
                            Insights & Intelligence
                        </span>
                    </motion.div>

                    <motion.h1
                        variants={fadeInUp}
                        className="text-6xl md:text-8xl font-bold tracking-tight leading-[0.9] mb-8"
                    >
                        Engineering <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
                            Perspectives.
                        </span>
                    </motion.h1>

                    <motion.p
                        variants={fadeInUp}
                        className="text-gray-400 text-lg md:text-xl leading-relaxed max-w-lg mb-10 border-l-2 border-white/10 pl-6"
                    >
                        Decoding complexity in fire protection and safety engineering through technical deep-dives and global regulatory updates.
                    </motion.p>

                    {/* 3. Refined Stats Row */}
                    <motion.div variants={fadeInUp} className="flex flex-wrap gap-12 pt-8 border-t border-white/5">
                        {stats.map((stat, i) => (
                            <div key={i} className="group">
                                <p className="text-4xl font-light tracking-tighter mb-1 group-hover:text-red-500 transition-colors">
                                    {stat.value}
                                </p>
                                <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-medium">
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </motion.div>
                </motion.div>

                {/* 4. Decorative Technical Element (Right Side) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="hidden lg:flex justify-end relative"
                >
                    <div className="w-64 h-64 border border-white/10 rounded-full flex items-center justify-center relative">
                        <div className="absolute inset-0 border border-red-600/20 rounded-full animate-[spin_20s_linear_infinite]" />
                        <div className="w-48 h-48 border border-white/5 rounded-full flex items-center justify-center">
                            <span className="text-[10px] font-mono text-white/30 rotate-90 uppercase tracking-widest">Archive_2026</span>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Decorative Blueprint Corner */}
            <div className="absolute bottom-10 left-10 hidden md:block">
                <div className="h-20 w-[1px] bg-gradient-to-b from-transparent via-white/20 to-transparent" />
                <p className="text-[10px] font-mono text-white/20 mt-4 [writing-mode:vertical-lr]">
                    REF_0492_A
                </p>
            </div>
        </section>
    );
}