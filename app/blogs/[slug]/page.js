import BlogDetailsPage from "@/components/Layout/Pages/BlogDetailsPage/BlogDetailsPage";

export async function generateStaticParams() {
    return [
        { slug: "fire-safety-regulations-updated-for-2026" },
        { slug: "launch-of-smart-detection-systems-in-uae" },
        { slug: "global-fire-safety-expo-2026" },
        { slug: "commercial-building-safety-improvements" },
    ];
};


const page = () => {
    return (
        <div>
            <BlogDetailsPage />
        </div>
    )
}

export default page