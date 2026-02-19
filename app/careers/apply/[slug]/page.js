import JobDetailPage from "@/components/Layout/Pages/JobDetailPage/JobDetailPage";

// Provide all slugs for static export
export async function generateStaticParams() {
  return [
    { slug: "senior-fire-safety-engineer" },
    { slug: "project-manager" },
    { slug: "electrical-engineer" },
    { slug: "hr-specialist" },
  ];
}

export default async function Page({ params }) {
  console.log("Page params:", params); // Debugging log
  // ✅ Await params if it's a Promise
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  // Pass slug to client component
  return <JobDetailPage slug={slug} />;
}
