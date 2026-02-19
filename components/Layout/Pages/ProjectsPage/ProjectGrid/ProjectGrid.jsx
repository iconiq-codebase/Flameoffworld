"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function ProjectGrid() {
    const projects = [
        {
            id: 1,
            title: "Offshore Fire Protection",
            country: "UAE",
            industry: "Oil & Gas",
            image: "/images/projects-page/projects/project-1.jpg",
            description: "Complete offshore platform fire suppression and detection system designed for high-risk marine environments with explosion-proof integration.",
            client: "ADNOC Offshore",
            completion: "2024",
            scope: [
                "Deluge System Installation",
                "Foam Suppression Network",
                "Addressable Fire Alarm System",
                "Marine-Grade Equipment",
                "Explosion-Proof Cabling"
            ]
        },
        {
            id: 2,
            title: "Commercial Tower Safety",
            country: "UK",
            industry: "Commercial",
            image: "/images/projects-page/projects/project-2.jpg",
            description: "Comprehensive fire detection and evacuation upgrade for a 42-story commercial skyscraper in central London.",
            client: "London Prime Developments",
            completion: "2023",
            scope: [
                "Intelligent Fire Alarm System",
                "Voice Evacuation System",
                "Smoke Extraction System",
                "Emergency Lighting Upgrade",
                "Fire Pump Room Modernization"
            ]
        },
        {
            id: 3,
            title: "National Ministry Protection",
            country: "Nepal",
            industry: "Government",
            image: "/images/projects-page/projects/project-3.jpg",
            description: "Advanced fire protection and monitoring solution for a high-security government ministry complex.",
            client: "Ministry of Infrastructure, Nepal",
            completion: "2022",
            scope: [
                "Central Fire Command Center",
                "VESDA Smoke Detection",
                "Hydrant & Sprinkler Network",
                "Perimeter Thermal Monitoring",
                "Integrated Security-Fire System"
            ]
        },
        {
            id: 4,
            title: "Manufacturing Suppression",
            country: "UAE",
            industry: "Manufacturing",
            image: "/images/projects-page/projects/project-4.jpg",
            description: "Industrial-grade fire suppression deployment across a large-scale manufacturing and warehousing facility.",
            client: "Emirates Industrial Group",
            completion: "2024",
            scope: [
                "High-Rack Warehouse Sprinklers",
                "Foam-Based Chemical Suppression",
                "Fire Water Storage Tanks",
                "Fire Pump & Diesel Backup System",
                "24/7 Monitoring Integration"
            ]
        }
    ];


    const countries = ["All", ...new Set(projects.map(p => p.country))];
    const industries = ["All", ...new Set(projects.map(p => p.industry))];

    const [selectedCountry, setSelectedCountry] = useState("All");
    const [selectedIndustry, setSelectedIndustry] = useState("All");
    const [selectedProject, setSelectedProject] = useState(null);

    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === "Escape") setSelectedProject(null);
        };
        window.addEventListener("keydown", handleEsc);
        return () => window.removeEventListener("keydown", handleEsc);
    }, []);


    const filteredProjects = useMemo(() => {
        return projects.filter(project => {
            return (selectedCountry === "All" || project.country === selectedCountry) &&
                (selectedIndustry === "All" || project.industry === selectedIndustry);
        });
    }, [selectedCountry, selectedIndustry]);

    return (
        <section className="py-32 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">

                {/* Technical Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <div className="max-w-xl">
                        <span className="text-red-600 font-black text-[10px] uppercase tracking-[0.4em] block mb-4">Engineering Legacy</span>
                        <h2 className="text-5xl font-black text-gray-900 tracking-tighter uppercase">Selected <br />Deployment.</h2>
                    </div>
                    <div className="hidden md:block">
                        <p className="text-gray-400 text-[10px] uppercase tracking-widest font-bold">Total Projects Tracked: {projects.length}</p>
                    </div>
                </div>

                {/* Modern Filter Interface */}
                <div className="space-y-8 mb-20 border-t border-gray-100 pt-12">
                    {/* Industry Filter (Horizontal Chips) */}
                    <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Industry:</span>
                        <div className="flex flex-wrap gap-8">
                            {industries.map((industry) => (
                                <button
                                    key={industry}
                                    onClick={() => setSelectedIndustry(industry)}
                                    className={`relative text-xs font-bold uppercase tracking-widest transition-colors ${selectedIndustry === industry ? "text-red-600" : "text-gray-400 hover:text-gray-900"
                                        }`}
                                >
                                    {industry}
                                    {selectedIndustry === industry && (
                                        <motion.div layoutId="industryUnderline" className="absolute -bottom-2 left-0 w-full h-[2px] bg-red-600" />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Country Filter (Horizontal Chips) */}
                    <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Country:</span>
                        <div className="flex flex-wrap gap-8">
                            {countries.map((country) => (
                                <button
                                    key={country}
                                    onClick={() => setSelectedCountry(country)}
                                    className={`relative text-xs font-bold uppercase tracking-widest transition-colors ${selectedCountry === country ? "text-red-600" : "text-gray-400 hover:text-gray-900"
                                        }`}
                                >
                                    {country}
                                    {selectedCountry === country && (
                                        <motion.div layoutId="countryUnderline" className="absolute -bottom-2 left-0 w-full h-[2px] bg-red-600" />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Project Grid */}
                <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-2 gap-4">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project) => (
                            <motion.div
                                key={project.id}
                                layout
                                onClick={() => setSelectedProject(project)}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.5 }}
                                className="group relative aspect-[16/10] bg-gray-100 overflow-hidden"
                            >
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-in-out opacity-80 group-hover:opacity-100"
                                />

                                {/* Overlay Content */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-10 flex flex-col justify-end">
                                    <div className="flex items-center gap-4 mb-4">
                                        <span className="px-3 py-1 bg-red-600 text-white text-[9px] font-black uppercase tracking-widest">
                                            {project.country}
                                        </span>
                                        <span className="text-white/60 text-[9px] font-black uppercase tracking-widest">
                                            {project.industry}
                                        </span>
                                    </div>

                                    <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight transform group-hover:-translate-y-2 transition-transform duration-500">
                                        {project.title}
                                    </h3>

                                    {/* Action Reveal */}
                                    <div className="h-0 opacity-0 group-hover:h-8 group-hover:opacity-100 transition-all duration-500 flex items-center gap-2">
                                        <span className="text-red-500 text-[10px] font-black uppercase tracking-widest">View Project Details</span>
                                        <div className="w-8 h-px bg-red-500" />
                                    </div>
                                </div>

                                {/* Corner Blueprint Accent */}
                                <div className="absolute top-6 right-6 text-white/20 text-[10px] font-mono group-hover:text-red-500 transition-colors">
                                    REF_ID_{project.id}00
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Empty State */}
                {filteredProjects.length === 0 && (
                    <div className="py-20 text-center border-2 border-dashed border-gray-100">
                        <p className="text-gray-400 uppercase tracking-widest text-sm font-bold">No deployments found for this criteria.</p>
                    </div>
                )}
            </div>

            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-6"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedProject(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ duration: 0.4 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white max-w-4xl w-full relative overflow-hidden"
                        >
                            {/* Close Button */}
                            <button
                                onClick={() => setSelectedProject(null)}
                                className="absolute top-6 right-6 text-gray-500 hover:text-red-600 font-bold text-sm uppercase tracking-widest"
                            >
                                Close
                            </button>

                            <div className="grid md:grid-cols-2">
                                {/* Image */}
                                <div className="relative h-80 md:h-full">
                                    <Image
                                        src={selectedProject.image}
                                        alt={selectedProject.title}
                                        fill
                                        className="object-cover"
                                    />
                                </div>

                                {/* Content */}
                                <div className="p-12 space-y-6">
                                    <div>
                                        <span className="text-red-600 text-[10px] font-black uppercase tracking-widest">
                                            {selectedProject.country} • {selectedProject.industry}
                                        </span>
                                        <h3 className="text-3xl font-black mt-4">
                                            {selectedProject.title}
                                        </h3>
                                    </div>

                                    <p className="text-gray-600 leading-relaxed">
                                        {selectedProject.description}
                                    </p>

                                    <div className="border-t pt-6 space-y-4">
                                        <p className="text-sm">
                                            <span className="font-bold">Client:</span> {selectedProject.client}
                                        </p>
                                        <p className="text-sm">
                                            <span className="font-bold">Completion:</span> {selectedProject.completion}
                                        </p>
                                    </div>

                                    <div>
                                        <h4 className="text-sm font-black uppercase tracking-widest mb-4">
                                            Scope of Work
                                        </h4>
                                        <ul className="space-y-2">
                                            {selectedProject.scope.map((item, i) => (
                                                <li key={i} className="text-gray-600 text-sm flex items-center gap-3">
                                                    <div className="w-2 h-2 bg-red-600" />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

        </section>
    );
}