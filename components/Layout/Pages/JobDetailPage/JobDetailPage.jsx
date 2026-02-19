"use client";

import Link from "next/link";

// Mock Job Data
const jobs = [
    {
        id: 1,
        title: "Senior Fire Safety Engineer",
        slug: "senior-fire-safety-engineer",
        department: "Engineering",
        location: "Dubai, UAE",
        description: "Lead fire safety system design and implementation for large industrial projects.",
        responsibilities: [
            "Design fire safety systems for industrial and offshore projects",
            "Oversee installation and commissioning teams",
            "Ensure compliance with international standards",
            "Coordinate with clients and regulatory authorities"
        ],
        reference: "REF_001"
    },
    {
        id: 2,
        title: "Project Manager",
        slug: "project-manager",
        department: "Project Management",
        location: "Abu Dhabi, UAE",
        description: "Manage project delivery for offshore and commercial safety systems.",
        responsibilities: [
            "Plan project timelines and deliverables",
            "Manage cross-functional teams",
            "Monitor budget and resources",
            "Report progress to senior management"
        ],
        reference: "REF_002"
    },
    {
        id: 3,
        title: "Electrical Engineer",
        slug: "electrical-engineer",
        department: "Engineering",
        location: "UK",
        description: "Design and oversee electrical systems for commercial projects.",
        responsibilities: [
            "Prepare electrical schematics and documentation",
            "Ensure compliance with safety regulations",
            "Collaborate with multidisciplinary teams",
            "Troubleshoot electrical issues on-site"
        ],
        reference: "REF_003"
    },
    {
        id: 4,
        title: "HR Specialist",
        slug: "hr-specialist",
        department: "Human Resources",
        location: "Dubai, UAE",
        description: "Manage talent acquisition and employee relations.",
        responsibilities: [
            "Recruit, interview, and onboard new employees",
            "Maintain employee records",
            "Develop HR policies",
            "Coordinate training and development programs"
        ],
        reference: "REF_004"
    },
];

export default function JobDetailPage({ slug }) {
    const job = jobs.find((j) => j.slug === slug);

    const handleApply = () => {
        const whatsappNumber = "+9779761096006"; // Replace with your WhatsApp number
        const text = `Hello, I am interested in applying for the position of ${job.title} (Reference: ${job.reference}). Could you please provide more information about the application process?`;
        window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank");
    }

    if (!job) {
        return (
            <div className="min-h-screen flex justify-center items-center text-gray-400 text-lg">
                Job not found.
            </div>
        );
    }

    return (
        <section className="bg-white text-[#1a1a1a] min-h-screen py-32 px-6 lg:px-12">
            {/* Breadcrumb */}
            <div className="mb-8 text-sm text-gray-500">
                <Link href="/" className="hover:text-red-600">Home</Link> /{" "}
                <Link href="/careers" className="hover:text-red-600">Careers</Link> /{" "}
                <span className="text-gray-900">{job.title}</span>
            </div>

            {/* Job Header */}
            <div className="mb-12 max-w-4xl">
                <h1 className="text-5xl font-bold tracking-tight mb-4">{job.title}</h1>
                <div className="flex flex-wrap gap-6 mb-6">
                    <span className="text-xs font-bold uppercase tracking-widest text-red-600">{job.department}</span>
                    <span className="text-xs font-bold uppercase tracking-widest text-gray-500">{job.location}</span>
                    <span className="text-xs font-mono text-gray-400">{job.reference}</span>
                </div>
                <p className="text-gray-700 text-lg leading-relaxed">{job.description}</p>
            </div>

            {/* Responsibilities */}
            <div className="mb-12 max-w-4xl">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Key Responsibilities</h2>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                    {job.responsibilities.map((item, i) => (
                        <li key={i}>{item}</li>
                    ))}
                </ul>
            </div>

            {/* Apply Button */}
            <div className="max-w-4xl">
                <button onClick={handleApply}
                    className="inline-block px-8 py-3 bg-red-600 text-white text-sm font-bold uppercase tracking-widest rounded hover:bg-red-700 transition-colors"
                >
                    Apply Now
                </button>
            </div>
        </section>
    );
}
