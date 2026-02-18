import IndustriesDetailPage from "@/components/Layout/Pages/IndustriesDetailPage/IndustriesDetailPage"

export async function generateStaticParams() {
    return [
        { slug: "oil-gas" },
        { slug: "airports" },
        { slug: "hospitals" },
        { slug: "manufacturing" },
        { slug: "commercial-buildings" },
        { slug: "government-projects" },
    ];
}

const Page = () => {
    return (
        <IndustriesDetailPage />
    );
};

export default Page;
