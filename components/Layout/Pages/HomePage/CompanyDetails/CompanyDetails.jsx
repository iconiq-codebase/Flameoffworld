"use client";

import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

const companyStats = [
    { label: "Global Talent", value: 1200, suffix: "+" },
    { label: "Strategic Offices", value: 25, suffix: "" },
    { label: "Projects Delivered", value: 5000, suffix: "+" },
    { label: "Safety Awards", value: 50, suffix: "+" },
];

function Counter({ value, direction = "up" }) {
    const ref = useRef(null);
    const motionValue = useMotionValue(direction === "down" ? value : 0);
    const springValue = useSpring(motionValue, {
        damping: 60,
        stiffness: 100,
    });
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    useEffect(() => {
        if (isInView) {
            motionValue.set(value);
        }
    }, [motionValue, isInView, value]);

    useEffect(() => {
        springValue.on("change", (latest) => {
            if (ref.current) {
                ref.current.textContent = Intl.NumberFormat("en-US").format(
                    Math.floor(latest)
                );
            }
        });
    }, [springValue]);

    return <span ref={ref} />;
}

export default function CompanyDetails() {
    const containerRef = useRef(null);

    return (
        <section ref={containerRef} className="py-24 lg:py-40 bg-white text-[#0a0a0a] overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="grid lg:grid-cols-12 gap-16 items-start">

                    {/* LEFT CONTENT (Column 1-5) */}
                    <div className="lg:col-span-5 space-y-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <p className="text-red-600 font-bold uppercase tracking-[0.5em] text-[10px] mb-4">
                                Our Footprint
                            </p>
                            <h2 className="text-5xl lg:text-6xl font-black leading-[0.9] uppercase tracking-tighter italic">
                                34 Years <br />
                                <span className="text-gray-300 not-italic">of Precision.</span>
                            </h2>
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="text-lg text-gray-600 font-light leading-relaxed border-l-2 border-red-600 pl-8"
                        >
                            Since 1991, we have evolved from a specialized engineering firm into a
                            <span className="text-black font-semibold"> global authority </span>
                            on life safety. We don't just mitigate risk; we engineer certainty for the
                            world's most complex industrial environments.
                        </motion.p>

                        <div className="pt-6">
                            <Link href="/about" className="group inline-flex items-center gap-6 text-[11px] font-black uppercase tracking-[0.3em]">
                                Explore Our History
                                <div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center group-hover:bg-red-600 group-hover:border-red-600 group-hover:text-white transition-all duration-500">
                                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z" fill="currentColor" />
                                    </svg>
                                </div>
                            </Link>
                        </div>
                    </div>

                    {/* RIGHT VISUALS & STATS (Column 7-12) */}
                    <div className="lg:col-span-7 relative">
                        {/* The "Ghost" Watermark */}
                        <span className="absolute -top-20 -right-10 text-[180px] font-black text-black/[0.03] select-none leading-none pointer-events-none">
                            DATA
                        </span>

                        <div className="grid grid-cols-2 gap-x-4 gap-y-16 relative z-10">
                            {/* Main Image Container */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 1 }}
                                viewport={{ once: true }}
                                className="col-span-2 mb-8"
                            >
                                <div className="relative aspect-[16/9] overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000 border border-black/5">
                                    <Image
                                        src="/images/homepage/about-company/company.jpg"
                                        alt="Infrastructure"
                                        fill
                                        className="object-cover transition-transform duration-700 hover:scale-105"
                                    />
                                    <div className="absolute top-0 left-0 bg-red-600 text-white px-6 py-2 text-[10px] font-bold uppercase tracking-widest">
                                        Legacy Excellence
                                    </div>
                                </div>
                            </motion.div>

                            {/* Staggered Stats */}
                            {companyStats.map((stat, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1, duration: 0.8 }}
                                    viewport={{ once: true }}
                                    className={`flex flex-col ${index % 2 !== 0 ? 'mt-12' : ''}`}
                                >
                                    <div className="flex items-baseline gap-1">
                                        <h3 className="text-6xl font-light tracking-tighter">
                                            <Counter value={stat.value} />
                                        </h3>
                                        <span className="text-2xl font-bold text-red-600">{stat.suffix}</span>
                                    </div>
                                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 mt-4 max-w-[120px] leading-relaxed">
                                        {stat.label}
                                    </p>
                                    <div className="w-8 h-[2px] bg-red-600 mt-4" />
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}