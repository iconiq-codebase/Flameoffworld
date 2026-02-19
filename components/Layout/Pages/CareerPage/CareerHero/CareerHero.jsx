"use client";

import { motion } from "framer-motion";

const CareerHero = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2, delayChildren: 0.3 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
    };

    return (
        <section className="relative overflow-hidden bg-white">
            {/* Background Subtle Tech Element */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-[#f9f9f9] -z-10 translate-x-20 skew-x-[-12deg]" />

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="max-w-7xl mx-auto px-6 lg:px-12"
            >
                <div className="grid lg:grid-cols-12 gap-12 items-end">

                    {/* Main Copy */}
                    <div className="lg:col-span-8">
                        <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
                            <div className="h-[1px] w-10 bg-red-600" />
                            <span className="text-red-600 font-bold text-[11px] uppercase tracking-[0.5em]">
                                Human Capital & Innovation
                            </span>
                        </motion.div>

                        <motion.h1
                            variants={itemVariants}
                            className="text-6xl md:text-8xl font-bold tracking-tighter uppercase leading-[0.85] mb-8"
                        >
                            Build the <br />
                            <span className="text-gray-300">Safest Future.</span>
                        </motion.h1>

                        <motion.p
                            variants={itemVariants}
                            className="text-gray-500 text-xl leading-relaxed max-w-2xl border-l-2 border-gray-100 pl-8"
                        >
                            We are looking for elite engineers, safety specialists, and innovators
                            ready to solve complex fire protection challenges across global industrial landscapes.
                        </motion.p>
                    </div>

                    {/* KPI Sidebar: Why Join? */}
                    <motion.div
                        variants={itemVariants}
                        className="lg:col-span-4 bg-[#0a0a0a] p-10 text-white relative"
                    >
                        <div className="absolute top-0 right-0 p-4 font-mono text-[8px] opacity-30 tracking-widest">
                            TALENT_ACQUISITION_2026
                        </div>

                        <div className="space-y-8">
                            <div>
                                <p className="text-3xl font-light tracking-tighter">0%</p>
                                <p className="text-[10px] uppercase tracking-widest text-gray-400">Compromise on Safety</p>
                            </div>
                            <div className="h-[1px] w-full bg-white/10" />
                            <div>
                                <p className="text-3xl font-light tracking-tighter">12+</p>
                                <p className="text-[10px] uppercase tracking-widest text-gray-400">Global Offices</p>
                            </div>
                            <div className="h-[1px] w-full bg-white/10" />
                            <div>
                                <p className="text-3xl font-light tracking-tighter">Gold</p>
                                <p className="text-[10px] uppercase tracking-widest text-gray-400">Training Standards</p>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Floating Scroll Indicator */}
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="mt-20 flex flex-col items-center lg:items-start gap-4"
                >
                    <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-gray-400">Explore Openings</span>
                    <div className="w-[1px] h-12 bg-gray-200" />
                </motion.div>
            </motion.div>
        </section>
    );
};

export default CareerHero;