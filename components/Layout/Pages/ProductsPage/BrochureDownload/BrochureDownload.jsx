"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { HiOutlineDocumentDownload } from "react-icons/hi";

export default function BrochureDownload({ brochure }) {
    // 3D Tilt Effect logic
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <section className="relative py-32 overflow-hidden bg-white">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-[#f9f9f9] -skew-x-12 translate-x-20" />

            <div className="relative max-w-screen-2xl mx-auto px-6 lg:px-20">
                <div className="flex flex-col lg:flex-row items-center gap-20">

                    {/* Left Side: Interactive 3D Mockup */}
                    <div className="lg:w-1/2 flex justify-center perspective-1000">
                        <motion.div
                            onMouseMove={handleMouseMove}
                            onMouseLeave={handleMouseLeave}
                            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                            className="relative w-full max-w-[450px] aspect-[1/1.4] bg-neutral-200 rounded-lg shadow-[0_50px_100px_-20px_rgba(0,0,0,0.2)]"
                        >
                            {/* Floating Badge */}
                            <div
                                style={{ transform: "translateZ(50px)" }}
                                className="absolute -top-6 -right-6 z-20 bg-red-600 text-white p-6 rounded-full shadow-xl"
                            >
                                <p className="text-[10px] font-black uppercase tracking-tighter text-center leading-none">
                                    New <br /> 2026
                                </p>
                            </div>

                            <Image
                                src={brochure.image}
                                alt={brochure.title}
                                fill
                                className="object-cover rounded-lg"
                                priority
                            />

                            {/* Glossy Overlay */}
                            <div className="absolute inset-0 rounded-lg bg-gradient-to-tr from-black/20 via-transparent to-white/10 pointer-events-none" />
                        </motion.div>
                    </div>

                    {/* Right Side: Editorial Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        viewport={{ once: true }}
                        className="lg:w-1/2 space-y-10"
                    >
                        <div className="space-y-4">
                            <span className="inline-block px-4 py-1 border border-red-200 text-red-600 text-[10px] font-bold uppercase tracking-[0.4em] rounded-full">
                                Technical Publication
                            </span>
                            <h2 className="text-5xl md:text-7xl font-black text-[#111111] leading-[0.9] tracking-tighter uppercase">
                                {brochure.title.split(' ').map((word, i) => (
                                    <span key={i} className={i === 0 ? "text-red-600" : ""}>{word} </span>
                                ))}
                            </h2>
                        </div>

                        <div className="max-w-md">
                            <p className="text-gray-500 text-lg leading-relaxed font-light mb-8">
                                {brochure.description}
                            </p>

                            <ul className="space-y-4 mb-12">
                                {['Full Technical Specs', 'Installation Guide', 'Certification Data'].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-[#111111]">
                                        <span className="w-1.5 h-1.5 bg-red-600 rounded-full" />
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            <motion.a
                                href={brochure.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="group relative inline-flex items-center gap-6 bg-[#111111] text-white px-12 py-6 rounded-sm overflow-hidden transition-all"
                            >
                                <div className="relative z-10 flex items-center gap-4">
                                    <span className="font-bold uppercase tracking-[0.2em] text-sm">Access Catalogue</span>
                                    <HiOutlineDocumentDownload className="text-2xl group-hover:translate-y-1 transition-transform" />
                                </div>
                                {/* Background Animation */}
                                <div className="absolute inset-0 bg-red-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16, 1, 0.3, 1]" />
                            </motion.a>

                            <p className="mt-6 text-[10px] text-gray-400 uppercase tracking-widest">
                                PDF Format • 12.4 MB • Available in 4 Languages
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}