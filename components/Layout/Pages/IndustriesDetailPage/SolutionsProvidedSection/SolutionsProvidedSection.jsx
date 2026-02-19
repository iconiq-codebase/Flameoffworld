"use client";

import { motion } from "framer-motion";
import {
    FaShieldAlt,
    FaCogs,
    FaFireExtinguisher,
    FaCheckCircle,
    FaPlane,
    FaBroadcastTower,
    FaHospital,
    FaBuilding
} from "react-icons/fa";

export default function SolutionsProvidedSection({ data }) {
    const iconMap = {
        FaShieldAlt: FaShieldAlt,
        FaCogs: FaCogs,
        FaFireExtinguisher: FaFireExtinguisher,
        FaCheckCircle: FaCheckCircle,
        FaPlane: FaPlane,
        FaBroadcastTower: FaBroadcastTower,
        FaHospital: FaHospital,
        FaBuilding: FaBuilding,
        
    };

    return (
        <section className="relative py-24 bg-white overflow-hidden">
            {/* Background Accent - Subtle "Engineering Grid" */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: `radial-gradient(#000 1px, transparent 1px)`, size: '40px 40px' }} />

            <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
                {/* Section Header */}
                <div className="mb-20">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-4 mb-4"
                    >
                        <span className="h-px w-12 bg-red-600" />
                        <p className="text-red-600 uppercase tracking-[0.4em] text-xs font-black">
                            {data.subtitle}
                        </p>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="text-5xl md:text-6xl font-black text-gray-900 tracking-tight"
                    >
                        {data.title.split(' ')[0]} <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-800">{data.title.split(' ')[1]}</span>
                    </motion.h2>
                </div>

                {/* Solutions Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 border-t border-gray-100">
                    {data.solutions.map((item, index) => {
                        const Icon = iconMap[item.icon] || FaCheckCircle;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.15, duration: 0.7 }}
                                viewport={{ once: true }}
                                className="group relative p-10 border-b border-r border-gray-100 last:border-r-0 md:even:border-r-0 lg:even:border-r lg:last:border-r-0 transition-all duration-500 hover:bg-gray-50/50"
                            >
                                {/* Active Indicator Line */}
                                <div className="absolute top-0 left-0 w-0 h-1 bg-red-600 group-hover:w-full transition-all duration-500" />

                                <div className="relative z-10">
                                    {/* Icon with "Pulse" effect on hover */}
                                    <div className="mb-8 relative inline-block">
                                        <div className="absolute inset-0 bg-red-100 rounded-full scale-0 group-hover:scale-150 opacity-0 group-hover:opacity-40 transition-transform duration-500" />
                                        <Icon className="text-3xl text-gray-900 group-hover:text-red-600 transition-colors duration-300 relative z-10" />
                                    </div>

                                    <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-red-600 transition-colors">
                                        {item.title}
                                    </h3>

                                    <p className="text-gray-500 leading-relaxed text-sm group-hover:text-gray-700 transition-colors">
                                        {item.description}
                                    </p>

                                    {/* Modern "Learn More" link that appears on hover */}
                                    <div className="mt-8 overflow-hidden">
                                        <button className="text-[10px] font-black uppercase tracking-widest text-red-600 flex items-center gap-2 translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                                            Deep Dive <span>→</span>
                                        </button>
                                    </div>
                                </div>

                                {/* Background Numbering for Depth */}
                                <span className="absolute bottom-4 right-8 text-7xl font-black text-gray-50 group-hover:text-red-50/50 transition-colors pointer-events-none -z-10">
                                    {index + 1}
                                </span>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}