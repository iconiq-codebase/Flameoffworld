"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaIndustry, FaCogs, FaWarehouse, FaGlobe, FaArrowRight } from "react-icons/fa";

const facilities = [
    {
        title: "Advanced Production",
        tag: "Automation",
        icon: FaIndustry,
        img: "/images/aboutpage/facilities/facility-1.png",
        description: "State-of-the-art automated production lines engineered for high-precision fire protection systems.",
    },
    {
        title: "R&D & Testing",
        tag: "Validation",
        icon: FaCogs,
        img: "/images/aboutpage/facilities/facility-2.png",
        description: "Comprehensive product validation, compliance testing, and continuous innovation facilities.",
    },
    {
        title: "Global Logistics",
        tag: "Warehousing",
        icon: FaWarehouse,
        img: "/images/aboutpage/facilities/facility-3.png",
        description: "Strategically located logistics hubs ensuring rapid deployment across six continents.",
    },
    {
        title: "Intl. Operations",
        tag: "Deployment",
        icon: FaGlobe,
        img: "/images/aboutpage/facilities/facility-4.png",
        description: "Integrated operations with centralized quality control and global compliance monitoring.",
    },
];

export default function ManufacturingFacilities() {
    return (
        <section className="py-24 lg:py-40 bg-white text-[#0a0a0a] overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">

                {/* Header Section */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8">
                    <div className="max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-3 mb-6"
                        >
                            <span className="w-10 h-[1px] bg-red-600" />
                            <p className="text-red-600 uppercase tracking-[0.5em] text-[10px] font-black">
                                Industrial Prowess
                            </p>
                        </motion.div>
                        <h2 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.9]">
                            Our Global <br />
                            <span className="text-gray-300">Infrastructure.</span>
                        </h2>
                    </div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-gray-500 text-sm uppercase tracking-widest font-medium max-w-[240px] leading-relaxed border-l border-gray-200 pl-6"
                    >
                        Pioneering safety through vertically integrated manufacturing.
                    </motion.p>
                </div>

                {/* Facilities Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-100 border border-gray-100">
                    {facilities.map((facility, index) => {
                        const Icon = facility.icon;

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="group relative bg-white overflow-hidden aspect-[4/5] md:aspect-auto md:h-[600px]"
                            >
                                {/* Background Image with Zoom & Grayscale effect */}
                                <div className="absolute inset-0 z-0">
                                    <Image
                                        src={facility.img}
                                        alt={facility.title}
                                        fill
                                        className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 ease-in-out"
                                    />
                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-[#0a0a0a]/70 group-hover:bg-[#0a0a0a]/40 transition-all duration-500" />
                                </div>

                                {/* Content Overlay */}
                                <div className="relative z-10 h-full p-10 flex flex-col justify-between text-white">
                                    <div className="flex justify-between items-start">
                                        <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-md group-hover:bg-red-600 group-hover:border-red-600 transition-all duration-500">
                                            <Icon size={18} />
                                        </div>
                                        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 group-hover:text-white transition-colors">
                                            {facility.tag}
                                        </span>
                                    </div>

                                    <div>
                                        <h3 className="text-2xl font-black uppercase tracking-tighter mb-4 translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                                            {facility.title}
                                        </h3>

                                        <div className="h-0 overflow-hidden group-hover:h-auto group-hover:mb-6 transition-all duration-500 opacity-0 group-hover:opacity-100">
                                            <p className="text-sm text-white/70 font-light leading-relaxed">
                                                {facility.description}
                                            </p>
                                        </div>

                                        <div className="w-full h-[1px] bg-white/20 relative">
                                            <div className="absolute top-0 left-0 h-full w-0 group-hover:w-full bg-red-600 transition-all duration-700" />
                                        </div>

                                        <div className="mt-4 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100 text-red-500">
                                            View Details <FaArrowRight size={10} />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Bottom Architectural Note */}
                <div className="mt-12 flex justify-end">
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.5em]">
                        ISO 9001:2015 & NFPA Compliant Facilities
                    </p>
                </div>
            </div>
        </section>
    );
}