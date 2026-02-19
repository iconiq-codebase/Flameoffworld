"use client";

import CareerHero from "./CareerHero/CareerHero";
import CareerContent from "./CareerHero/CareerContent/CareerContent";

export default function CareerPage() {

    return (
        <section className="bg-white text-[#1a1a1a] min-h-screen py-32">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">

                {/* HERO SECTION */}
                <CareerHero />

                {/*MAIN CONTENT */}
                <CareerContent />
            </div>
        </section>
    );
}
