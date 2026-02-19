"use client";

import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaGlobe } from "react-icons/fa";

export default function OfficeAddresses() {
    const offices = [
        {
            city: "New York",
            zone: "Zone-01",
            country: "USA",
            address: "123 5th Avenue, Manhattan, NY 10001",
            phone: "+1 212-555-0123",
            email: "nyoffice@example.com",
        },
        {
            city: "London",
            zone: "Zone-02",
            country: "UK",
            address: "45 Baker Street, London, W1U 7EX",
            phone: "+44 20 7946 0123",
            email: "londonoffice@example.com",
        },
        {
            city: "Dubai",
            zone: "Zone-03",
            country: "UAE",
            address: "Business Bay Tower, Dubai",
            phone: "+971 4 555 0123",
            email: "dubaioffice@example.com",
        },
    ];

    return (
        <section className="relative py-32 bg-white overflow-hidden">
            {/* Background Decorative Element */}
            <div className="absolute top-0 right-0 p-20 opacity-[0.02] pointer-events-none">
                <FaGlobe className="text-[40rem] rotate-12" />
            </div>

            <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-24 border-b border-gray-100 pb-12">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <p className="text-red-600 uppercase tracking-[0.5em] text-xs font-black mb-4">
                            Strategic Locations
                        </p>
                        <h2 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter">
                            Our <span className="text-gray-300">Hubs.</span>
                        </h2>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-gray-400 text-xs uppercase tracking-widest hidden md:block"
                    >
                        Global Response Network / Established 1998
                    </motion.p>
                </div>

                {/* Offices Grid */}
                <div className="grid lg:grid-cols-3 gap-0 border border-gray-100">
                    {offices.map((office, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative p-12 bg-white hover:bg-gray-50 transition-all duration-700 border-r last:border-r-0 border-gray-100"
                        >
                            {/* Scan Line Animation */}
                            <div className="absolute top-0 left-0 w-full h-[2px] bg-red-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                            {/* Serialized Zone Tag */}
                            <span className="text-[10px] font-black text-red-600 tracking-widest uppercase mb-10 block">
                                {office.zone}
                            </span>

                            {/* City Name with Outline Effect */}
                            <div className="relative mb-12">
                                <h3 className="text-4xl font-black text-gray-900 relative z-10 group-hover:text-red-600 transition-colors duration-500">
                                    {office.city}
                                </h3>
                                <span className="absolute -top-6 -left-2 text-6xl font-black text-gray-50 opacity-0 group-hover:opacity-100 transition-all duration-700 pointer-events-none">
                                    {office.city}
                                </span>
                                <p className="text-gray-400 text-sm font-medium uppercase tracking-widest mt-1">
                                    {office.country}
                                </p>
                            </div>

                            {/* Contact Details with Clean Icons */}
                            <div className="space-y-6 relative z-10">
                                <div className="flex items-start gap-4 group/item">
                                    <div className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center group-hover/item:border-red-600 transition-colors">
                                        <FaMapMarkerAlt className="text-gray-400 group-hover/item:text-red-600 text-xs" />
                                    </div>
                                    <p className="text-gray-500 text-sm leading-relaxed flex-1">
                                        {office.address}
                                    </p>
                                </div>

                                <div className="flex items-center gap-4 group/item">
                                    <div className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center group-hover/item:border-red-600 transition-colors">
                                        <FaPhoneAlt className="text-gray-400 group-hover/item:text-red-600 text-xs" />
                                    </div>
                                    <p className="text-gray-900 font-bold text-sm tracking-tight">
                                        {office.phone}
                                    </p>
                                </div>

                                <div className="flex items-center gap-4 group/item">
                                    <div className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center group-hover/item:border-red-600 transition-colors">
                                        <FaEnvelope className="text-gray-400 group-hover/item:text-red-600 text-xs" />
                                    </div>
                                    <p className="text-gray-600 text-sm font-medium hover:text-red-600 transition-colors cursor-pointer">
                                        {office.email}
                                    </p>
                                </div>
                            </div>

                            {/* Aesthetic "Plus" Corner Decorative */}
                            <div className="absolute bottom-6 right-6 text-gray-100 group-hover:text-red-100 transition-colors">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <line x1="12" y1="5" x2="12" y2="19"></line>
                                    <line x1="5" y1="12" x2="19" y2="12"></line>
                                </svg>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}