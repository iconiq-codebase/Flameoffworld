'use client'
import OverviewSection from "./OverviewSection/OverviewSection";
import ProductsHero from "./ProductsHero/ProductsHero"
import FireAlarmSubProducts from "./SubProducts/SubProducts";
import BrochureDownload from "./BrochureDownload/BrochureDownload";
import TechnicalSpecs from "./TechnicalSpecs/TechnicalSpecs";

const ProductsPage = () => {

    const heroData = {
        backgroundImage: "/images/produtspage/hero-section/fire.jpg",
        breadcrumb: [
            { label: "Home", active: false },
            { label: "Products", active: false },
            { label: "Fire Alarm Systems", active: true },
        ],
        title: "Advanced",
        subtitle: "Fire Alarm Solutions",
        description:
            "Protecting lives and property with intelligent, high-performance fire detection and alarm systems designed for modern industrial and commercial facilities.",
        ctaLabel: "Explore Fire Alarms",
        ctaHref: "/products/fire-alarms",
    };

    const overviewData = [
        {
            subtitle: "Core Features",
            title: "Intelligent Smoke & Heat Detection",
            description:
                "Our fire alarm systems detect smoke, heat, and gas with precision sensors, triggering instant alerts to ensure maximum safety.",
            image: "/images/produtspage/overviews/overview-1.jpg",
            imagePosition: "left",
        },
        {
            subtitle: "Integrated Systems",
            title: "Seamless Building Integration",
            description:
                "Easily integrate alarms with existing building management systems for real-time monitoring and automated emergency response.",
            image: "/images/produtspage/overviews/overview-2.jpg",
            imagePosition: "right",
            highlight: "Compatible with IoT-enabled smart buildings.",
        },
        {
            subtitle: "Compliance & Safety",
            title: "Global Standards Certified",
            description:
                "Our alarms are fully compliant with NFPA, UL, and ISO safety standards, ensuring reliability and peace of mind for industrial and commercial facilities.",
            image: "/images/produtspage/overviews/overview-3.jpg",
            imagePosition: "left",
        },
    ];

    const SubProductsData = [
        {
            title: "Conventional Smoke Detector",
            description:
                "Reliable smoke detection for commercial and industrial buildings, quick response with low false alarms.",
            image: "/images/produtspage/sub-products/sub-1.jpg",
            category: "Smoke Detection",
            link: "/products?category=conventional-smoke",
        },
        {
            title: "Addressable Heat Detector",
            description:
                "Advanced heat detection system with addressable panels for precise identification of fire zones.",
            image: "/images/produtspage/sub-products/sub-2.jpg",
            category: "Heat Detection",
            link: "/products?category=addressable-heat",
        },
        {
            title: "Manual Call Point",
            description:
                "Emergency pull station to trigger alarms manually, compliant with NFPA and UL standards.",
            image: "/images/produtspage/sub-products/sub-3.jpg",
            category: "Manual Activation",
            link: "/products?category=manual-call-point",
        },
        {
            title: "Fire Alarm Control Panel",
            description:
                "Centralized intelligent panel to monitor and control all fire alarm devices in the building.",
            image: "/images/produtspage/sub-products/sub-4.jpg",
            category: "Control Systems",
            link: "/products?category=fire-alarm-control-panel",
        },
        {
            title: "Sounder & Beacon",
            description:
                "Audible and visual alarm devices to alert occupants during an emergency, robust and high visibility.",
            image: "/images/produtspage/sub-products/sub-5.jpg",
            category: "Notification Devices",
            link: "/products?category=sounder-beacon",
        },
    ]

    const Brochure = {
        title: "Fire Alarm Product Catalog 2026",
        description:
            "Download our complete Fire Alarm product brochure, including specifications, features, and compliance standards for industrial and commercial safety solutions.",
        image: "/images/produtspage/brochur/cover-1.png",
        link: "/brochures/fire-alarm-catalog-2026.pdf",
    };

    const fireAlarmSpecs = [
        { label: "Detection Type", value: "Smoke & Heat Detection" },
        { label: "Power Supply", value: "24V DC / 230V AC" },
        { label: "Sound Level", value: "85 dB @ 3m" },
        { label: "Operating Temperature", value: "-10°C to 55°C" },
        { label: "Compliance Standards", value: "NFPA, UL, ISO 9001" },
        { label: "Coverage Area", value: "Up to 100 m² per detector" },
    ];

    return (
        <div>
            <ProductsHero data={heroData} />
            <OverviewSection sections={overviewData} />
            <TechnicalSpecs specs={fireAlarmSpecs} title="Fire Alarm Product Specs" />
            <BrochureDownload brochure={Brochure} />
            <FireAlarmSubProducts products={SubProductsData} />
        </div>
    )
}

export default ProductsPage