'use client';
import { useParams } from "next/navigation";
import IndustriesDetailsHero from "./IndustriesDetailsHero/IndustriesDetailsHero";
import ChallengesSection from "./ChallengesSection/ChallengesSection";
import SolutionsProvidedSection from "./SolutionsProvidedSection/SolutionsProvidedSection";
import CaseStudiesSection from "./CaseStudiesSection/CaseStudiesSection";

const IndustriesDetailPage = () => {
  const params = useParams(); // returns { slug: 'your-slug' }
  const slug = params?.slug;

  return (
    <div>

      <IndustriesDetailsHero
        data={{
          industry: "Oil & Gas Industry",
          title: "Safety & Innovation",
          subTitle: "at the",
          highlight: "Energy Frontier",
          description:
            "Delivering state-of-the-art fire protection and emergency response systems. Trusted by the world’s leading energy companies to protect what matters most.",
          backgroundImage: "/images/industries-details-page/hero-section/hero.jpg",
        }}
      />

      <ChallengesSection
        data={{
          title: "Industry Challenges",
          subtitle: "What we overcome",
          challenges: [
            {
              title: "High-risk Environments",
              description:
                "Oil rigs, refineries, and pipelines require specialized fire protection.",
            },
            {
              title: "Regulatory Compliance",
              description:
                "Meeting international safety and environmental standards across multiple regions.",
            },
            {
              title: "Operational Continuity",
              description:
                "Minimizing downtime during safety upgrades or incidents is critical.",
            },
            {
              title: "Extreme Weather Conditions",
              description:
                "Facilities exposed to storms, floods, and temperature extremes require resilient systems.",
            },
            {
              title: "Aging Infrastructure",
              description:
                "Upgrading and integrating safety systems in old structures without disruption.",
            },
            {
              title: "Supply Chain & Logistics",
              description:
                "Ensuring timely delivery of critical safety equipment and components.",
            },
          ],
        }}
      />

      <SolutionsProvidedSection
        data={{
          title: "Solutions Provided",
          subtitle: "How we safeguard your industry",
          solutions: [
            {
              icon: "FaShieldAlt",
              title: "Fire Protection Systems",
              description: "Advanced fire suppression for critical areas.",
            },
            {
              icon: "FaCogs",
              title: "Automation & Control",
              description: "Intelligent monitoring and automated response systems.",
            },
            {
              icon: "FaFireExtinguisher",
              title: "Emergency Response",
              description: "Rapid and reliable emergency safety measures.",
            },
            {
              icon: "FaCheckCircle",
              title: "Compliance & Auditing",
              description: "Ensuring international safety standards are met.",
            },
          ],
        }}
      />

      <CaseStudiesSection
        data={{
          title: "Case Studies",
          subtitle: "Our successful projects",
          studies: [
            {
              title: "Offshore Oil Rig Safety Upgrade",
              description:
                "Installed integrated fire protection and emergency response systems on an active offshore rig.",
              image: "/images/industries-details-page/case-study/oil-rig.jpg",
              link: "/case-studies/oil-rig",
            },
            {
              title: "High-rise Commercial Fire Safety",
              description:
                "Implemented automated sprinkler and alarm systems in a 50-floor office tower.",
              image: "/images/industries-details-page/case-study/commercial-building.jpg",
              link: "/case-studies/commercial-building",
            },
            {
              title: "Government Ministry Fire System",
              description:
                "Delivered end-to-end fire protection for a national government complex, fully compliant with regulations.",
              image: "/images/industries-details-page/case-study/government.jpg",
              link: "/case-studies/government",
            },
          ],
        }}
      />


    </div>
  )
}

export default IndustriesDetailPage