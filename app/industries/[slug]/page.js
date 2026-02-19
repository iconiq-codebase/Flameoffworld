import IndustriesDetailPage from "@/components/Layout/Pages/IndustriesDetailPage/IndustriesDetailPage"

export async function generateStaticParams() {
    return [
        { slug: "oil-gas" },
        { slug: "airports" },
        { slug: "hospitals" },
        { slug: "manufacturing" },
        { slug: "commercial" },
        { slug: "government" },
    ];
}

const Page = async({ params }) => {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  return (
    <IndustriesDetailPage slug={slug} />
  );
};

export default Page;
