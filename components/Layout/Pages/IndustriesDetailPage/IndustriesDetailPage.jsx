'use client';
import { useParams } from "next/navigation";
import IndustriesDetailsHero from "./IndustriesDetailsHero/IndustriesDetailsHero";

const IndustriesDetailPage = () => {
  const params = useParams(); // returns { slug: 'your-slug' }
  const slug = params?.slug;

  const data = {
    industry: "Oil & Gas Industry",
    title: "Safety & Innovation",
    subTitle: "at the",
    highlight: "Energy Frontier",
    description:
      "Delivering state-of-the-art fire protection and emergency response systems. Trusted by the world’s leading energy companies to protect what matters most.",
    backgroundImage: "/images/industries-details-page/hero-section/hero.jpg",
  }

  return (
    <div>
      <IndustriesDetailsHero
        data={data}
      />
    </div>
  )
}

export default IndustriesDetailPage