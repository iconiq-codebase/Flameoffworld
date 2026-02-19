"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const CareerContent = () => {
    const jobs = [
        {
            id: 1,
            title: "Senior Fire Safety Engineer",
            slug: "senior-fire-safety-engineer",
            department: "Engineering",
            location: "Dubai, UAE",
            description: "Lead fire safety system design and implementation for large industrial projects."
        },
        {
            id: 2,
            title: "Project Manager",
            slug: "project-manager",
            department: "Project Management",
            location: "Abu Dhabi, UAE",
            description: "Manage project delivery for offshore and commercial safety systems."
        },
        {
            id: 3,
            title: "Electrical Engineer",
            slug: "electrical-engineer",
            department: "Engineering",
            location: "UK",
            description: "Design and oversee electrical systems for commercial projects."
        },
        {
            id: 4,
            title: "HR Specialist",
            slug: "hr-specialist",
            department: "Human Resources",
            location: "Dubai, UAE",
            description: "Manage talent acquisition and employee relations."
        },
    ];

    const departments = ["All", ...Array.from(new Set(jobs.map((j) => j.department)))];
    const locations = ["All", ...Array.from(new Set(jobs.map((j) => j.location)))];

    const [selectedDepartment, setSelectedDepartment] = useState("All");
    const [selectedLocation, setSelectedLocation] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredJobs = useMemo(() => {
        return jobs.filter(
            (job) =>
                (selectedDepartment === "All" || job.department === selectedDepartment) &&
                (selectedLocation === "All" || job.location === selectedLocation) &&
                (job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    job.description.toLowerCase().includes(searchQuery.toLowerCase()))
        );
    }, [selectedDepartment, selectedLocation, searchQuery]);

    return (
        <section className="max-w-7xl mx-auto px-6 lg:px-12  bg-white">

            {/* --- SEARCH & FILTERS --- */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-20 border-b border-gray-100 pb-12">

                {/* SEARCH BOX */}
                <div className="flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-red-600 mb-2">Search Jobs</p>
                    <input
                        type="text"
                        placeholder="Search by title or keyword..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-200 rounded-sm text-sm focus:outline-none focus:ring-1 focus:ring-red-600"
                    />
                </div>

                {/* DEPARTMENT FILTER */}
                <div className="space-y-6">
                    <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-red-600">Filter by Department</p>
                    <div className="flex flex-wrap gap-x-8 gap-y-4">
                        {departments.map((dep) => (
                            <button
                                key={dep}
                                onClick={() => setSelectedDepartment(dep)}
                                className={`text-xs font-bold uppercase tracking-widest transition-all relative pb-2 ${selectedDepartment === dep ? "text-black" : "text-gray-300 hover:text-gray-500"
                                    }`}
                            >
                                {dep}
                                {selectedDepartment === dep && (
                                    <motion.div layoutId="underlineDep" className="absolute bottom-0 left-0 w-full h-[2px] bg-red-600" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* LOCATION FILTER */}
                <div className="flex flex-wrap gap-4 bg-gray-50 p-2 rounded-sm border border-gray-100">
                    {locations.map((loc) => (
                        <button
                            key={loc}
                            onClick={() => setSelectedLocation(loc)}
                            className={`px-4 py-2 text-[10px] font-bold uppercase tracking-tighter transition-colors ${selectedLocation === loc ? "bg-black text-white" : "text-gray-400 hover:bg-gray-200"
                                }`}
                        >
                            {loc}
                        </button>
                    ))}
                </div>
            </div>

            {/* --- JOB LIST --- */}
            <div className="space-y-0">
                <AnimatePresence mode="popLayout">
                    {filteredJobs.map((job) => (
                        <motion.div
                            layout
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            key={job.id}
                            className="group relative border-b border-gray-100 py-10 transition-all hover:bg-gray-50/50 px-4"
                        >
                            <div className="grid lg:grid-cols-12 gap-6 items-center">
                                {/* Meta */}
                                <div className="lg:col-span-2">
                                    <span className="text-[10px] font-mono text-gray-400 block mb-1">REF_00{job.id}</span>
                                    <p className="text-[10px] font-bold uppercase text-red-600 tracking-widest">{job.department}</p>
                                </div>

                                {/* Title & Info */}
                                <div className="lg:col-span-6">
                                    <h2 className="text-2xl font-bold tracking-tight text-gray-900 group-hover:text-red-600 transition-colors mb-2">
                                        {job.title}
                                    </h2>
                                    <p className="text-sm text-gray-500 max-w-md line-clamp-1 group-hover:line-clamp-none transition-all">
                                        {job.description}
                                    </p>
                                </div>

                                {/* Location */}
                                <div className="lg:col-span-2">
                                    <div className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-gray-300 group-hover:bg-red-600" />
                                        <p className="text-xs font-bold uppercase tracking-widest text-gray-500">{job.location}</p>
                                    </div>
                                </div>
                                {/* Action */}
                                <div className="lg:col-span-2 lg:text-right">
                                    <Link
                                        href={`/careers/apply/${job.slug}`}
                                        className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] border-b-2 border-black pb-1 group-hover:border-red-600 group-hover:text-red-600 transition-all"
                                    >
                                        View Position <span>→</span>
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* EMPTY STATE */}
            {filteredJobs.length === 0 && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="py-32 text-center border border-dashed border-gray-200"
                >
                    <p className="text-[10px] font-mono text-gray-400 uppercase tracking-[0.5em]">
                        No Positions Match Selected Parameters
                    </p>
                </motion.div>
            )}

            {/* Bottom Technical Accent */}
            <div className="mt-20 flex justify-between items-center text-[9px] font-mono text-gray-400 uppercase tracking-[0.3em]">
                <span>Status: Active_Recruitment</span>
                <span>Updated: 19_FEB_2026</span>
            </div>
        </section>
    );
};

export default CareerContent;
