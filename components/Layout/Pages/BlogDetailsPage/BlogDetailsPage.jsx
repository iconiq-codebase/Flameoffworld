"use client";

import Link from "next/link";
import BlogHero from "./BlogHero/BlogHero";
import ContentSection from "./ContentSection/ContentSection";

export default function BlogDetailPage() {
    // Static data for now (replace with dynamic later)
    const blog = {
        title: "Fire Safety Regulations Updated for 2026",
        category: "News",
        date: "January 12, 2026",
        image: "/images/blogs-page/blogs/blog-1.jpg",
        content: `
        Global fire safety compliance standards have been revised to address emerging industrial risks.
        These changes impact oil & gas facilities, commercial towers, and manufacturing units.
        
        Companies are now required to implement enhanced smoke detection and evacuation protocols.
        `
    };

    return (
        <section className="bg-white text-gray-900">

            {/* HERO SECTION */}
            <BlogHero blog={blog} />
            {/* CONTENT + SIDEBAR */}
            <ContentSection content={blog.content} />

            {/* FOOTER NAV */}
            <div className="border-t border-gray-100 py-12 text-center">
                <Link href="/blogs">
                    <button className="text-red-600 font-black uppercase tracking-widest text-sm hover:underline">
                        Back to All Articles
                    </button>
                </Link>
            </div>

        </section>
    );
}
