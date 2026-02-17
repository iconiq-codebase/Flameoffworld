"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

const companyStats = [
    { label: "Established", value: 1991, suffix: "" },
    { label: "Global Talent", value: 1200, suffix: "+" },
    { label: "Strategic Offices", value: 25, suffix: "" },
    { label: "Projects Delivered", value: 5000, suffix: "+" },
    { label: "Safety Awards", value: 50, suffix: "+" },
];

export default function CompanyDetails() {
    const [counters, setCounters] = useState(companyStats.map(() => 0));
    const [hasAppeared, setHasAppeared] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setHasAppeared(true);
            },
            { threshold: 0.3 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!hasAppeared) return;
        const durations = 2000;
        const frameRate = 1000 / 60;
        const totalFrames = durations / frameRate;

        const timer = setInterval(() => {
            setCounters((prev) => {
                const finished = prev.every((val, i) => val >= companyStats[i].value);
                if (finished) {
                    clearInterval(timer);
                    return prev;
                }
                return prev.map((currentVal, i) => {
                    const target = companyStats[i].value;
                    const increment = target / totalFrames;
                    return Math.min(Math.ceil(currentVal + increment), target);
                });
            });
        }, frameRate);

        return () => clearInterval(timer);
    }, [hasAppeared]);

    return (
        <section ref={sectionRef} className="py-24 bg-[#f5f5f5] text-[#111111] overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">

                    {/* Left Side: Image */}
                    <div className="lg:w-1/2 relative">
                        <div className="absolute -top-6 -left-6 w-32 h-32 border-t-2 border-l-2 border-[#D50000] z-0 hidden md:block" />

                        <div className="relative z-10 rounded-none overflow-hidden group">
                            <Image
                                src="/images/homepage/about-company/company.jpg"
                                alt="Our Headquarters"
                                width={800}
                                height={600}
                                className="object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                            />
                            <div className="absolute bottom-0 right-0 bg-[#D50000] p-6 hidden md:block">
                                <p className="text-sm font-black tracking-widest uppercase text-white">Since 1991</p>
                            </div>
                        </div>

                        <span className="absolute -bottom-10 -right-10 text-[120px] font-black text-black/5 select-none hidden lg:block">
                            ESTB
                        </span>
                    </div>

                    {/* Right Side: Content */}
                    <div className="lg:w-1/2">
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <p className="text-[#D50000] font-black uppercase tracking-[0.4em] text-xs">
                                    Our Legacy
                                </p>
                                <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight leading-none">
                                    Engineering a <br />
                                    <span className="text-gray-500">Safer Tomorrow.</span>
                                </h2>
                            </div>

                            <p className="text-gray-700 text-lg leading-relaxed max-w-xl">
                                We are a global leader in industrial safety solutions, delivering
                                <span className="font-medium text-[#111111]"> world-class fire protection</span> and
                                engineering excellence. Our commitment to innovation drives us to protect
                                critical infrastructure across 25+ countries.
                            </p>

                            <div className="pt-8 grid grid-cols-2 gap-y-10 gap-x-6 border-t border-gray-300">
                                {companyStats.slice(1).map((stat, index) => (
                                    <div key={index} className="flex flex-col">
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-4xl md:text-5xl font-black tracking-tighter text-[#111111]">
                                                {counters[index + 1]}
                                            </span>
                                            <span className="text-[#D50000] text-2xl font-bold">
                                                {stat.suffix}
                                            </span>
                                        </div>
                                        <p className="uppercase tracking-[0.2em] text-[10px] font-bold text-gray-500 mt-2">
                                            {stat.label}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <div className="pt-10">
                                <Link href="/about" className="group flex items-center gap-4 text-xs font-black uppercase tracking-widest hover:text-[#D50000] transition-colors">
                                    Read our full story
                                    <span className="w-8 h-[1px] bg-[#111111] group-hover:bg-[#D50000] group-hover:w-12 transition-all" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
