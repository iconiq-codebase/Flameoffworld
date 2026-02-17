"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaMapMarkerAlt } from "react-icons/fa";

const projects = [
    {
        title: "Industrial Fire Protection",
        img: "/images/homepage/projects/project1.jpg",
        description: "Comprehensive fire suppression for high-risk manufacturing.",
        category: "Manufacturing",
        location: "Singapore",
        link: "/projects/project1"
    },
    {
        title: "Oil & Gas Safety Systems",
        img: "/images/homepage/projects/project2.jpg",
        description: "Explosion-proof security across multiple refineries.",
        category: "Oil & Gas",
        location: "Dubai, UAE",
        link: "/projects/project2"
    },
    {
        title: "Healthcare Safety Upgrade",
        img: "/images/homepage/projects/project3.jpg",
        description: "Advanced life safety systems for regional medical hubs.",
        category: "Healthcare",
        location: "Riyadh, KSA",
        link: "/projects/project3"
    },
    {
        title: "Maritime Protection",
        img: "/images/homepage/projects/project4.jpg",
        description: "Corrosion-resistant safety for offshore shipyards.",
        category: "Maritime",
        location: "Doha, Qatar",
        link: "/projects/project4"
    },
];

const categories = ["All", "Manufacturing", "Oil & Gas", "Healthcare", "Maritime"];

export default function FeaturedProjects() {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredProjects =
        activeCategory === "All"
            ? projects
            : projects.filter((p) => p.category === activeCategory);

    return (
        <section className="py-24 bg-white text-[#111]">
            <div className="max-w-7xl mx-auto px-6 md:px-12">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                    <div className="space-y-4">
                        <p className="text-[#D50000] font-black uppercase tracking-[0.4em] text-xs">Case Studies</p>
                        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">
                            Global <span className="text-gray-300 text-outline">Projects</span>
                        </h2>
                    </div>

                    {/* Minimalist Filter Tabs */}
                    <nav className="flex flex-wrap gap-x-8 gap-y-4">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`relative pb-2 text-[11px] font-black uppercase tracking-widest transition-colors duration-300 ${activeCategory === cat ? "text-[#D50000]" : "text-gray-400 hover:text-[#111]"
                                    }`}
                            >
                                {cat}
                                {activeCategory === cat && (
                                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#D50000] animate-in fade-in slide-in-from-left-full duration-500" />
                                )}
                            </button>
                        ))}
                    </nav>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {filteredProjects.map((project, index) => (
                        <div
                            key={project.title}
                            className="group relative h-[450px] overflow-hidden bg-[#111]"
                        >
                            {/* Project Image */}
                            <Image
                                src={project.img}
                                alt={project.title}
                                fill
                                className="object-cover opacity-80 transition-all duration-1000 group-hover:scale-110 group-hover:opacity-40"
                            />

                            {/* Corner Badge */}
                            <div className="absolute top-6 left-6 z-20">
                                <span className="bg-[#D50000] text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5">
                                    {project.category}
                                </span>
                            </div>

                            {/* Content Overlay */}
                            <div className="absolute inset-0 z-10 flex flex-col justify-end p-8 md:p-12">
                                <div className="space-y-4 translate-y-6 transition-transform duration-500 group-hover:translate-y-0">
                                    <div className="flex items-center gap-2 text-gray-400 text-[10px] uppercase font-bold tracking-[0.2em]">
                                        <FaMapMarkerAlt className="text-[#D50000]" />
                                        {project.location}
                                    </div>

                                    <h3 className="text-2xl md:text-3xl font-black text-white uppercase leading-none">
                                        {project.title}
                                    </h3>

                                    <p className="text-gray-300 text-sm max-w-sm line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                        {project.description}
                                    </p>

                                    <div className="pt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                                        <Link
                                            href={project.link}
                                            className="inline-flex items-center gap-4 text-white text-[10px] font-black uppercase tracking-[0.2em] group/btn"
                                        >
                                            View Full Study
                                            <span className="w-8 h-[1px] bg-white group-hover/btn:w-12 group-hover/btn:bg-[#D50000] transition-all" />
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            {/* Decorative Corner (Premium Feel) */}
                            <div className="absolute bottom-0 right-0 w-0 h-0 border-b-[60px] border-r-[60px] border-b-transparent border-r-[#D50000]/0 group-hover:border-r-[#D50000]/20 transition-all duration-700" />
                        </div>
                    ))}
                </div>

                {/* Global Capability Note */}
                <div className="mt-16 py-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
                    <p className="text-gray-400 text-sm italic italic">
                        * All projects compliant with local civil defense and NFPA safety codes.
                    </p>
                    <Link href="/projects" className="bg-[#111] text-white px-10 py-4 text-xs font-black uppercase tracking-widest hover:bg-[#D50000] transition-all duration-500">
                        Explore All 500+ Projects
                    </Link>
                </div>
            </div>
        </section>
    );
}