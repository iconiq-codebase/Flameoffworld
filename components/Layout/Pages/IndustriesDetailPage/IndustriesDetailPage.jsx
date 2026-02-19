'use client';
import IndustriesDetailsHero from "./IndustriesDetailsHero/IndustriesDetailsHero";
import ChallengesSection from "./ChallengesSection/ChallengesSection";
import SolutionsProvidedSection from "./SolutionsProvidedSection/SolutionsProvidedSection";
import CaseStudiesSection from "./CaseStudiesSection/CaseStudiesSection";
import industryData from "@/Data/IndustryData/IndustryData";
import IndustryNotFound from "./IndustryNotFound/IndustryNotFound";

const IndustriesDetailPage = ({ slug }) => {
  const industry = industryData.find((item) => item.slug === slug);

  if (!industry) {
    return <IndustryNotFound />;
  }

  return (
    <div>

      <IndustriesDetailsHero
        data={{
          industry: industry.hero.industry,
          title: industry.hero.title,
          subTitle: industry.hero.subTitle,
          highlight: industry.hero.highlight,
          description: industry.hero.description,
          backgroundImage: industry.hero.backgroundImage,
        }}
      />

      <ChallengesSection
        data={{
          title: industry.challenges.title,
          subtitle: industry.challenges.subtitle,
          challenges: industry.challenges.challenges,
        }}
      />

      <SolutionsProvidedSection
        data={{
          title: industry.solutions.title,
          subtitle: industry.solutions.subtitle,
          solutions: industry.solutions.solutions,
        }}
      />

      <CaseStudiesSection
        data={{
          title: industry.caseStudies.title,
          subtitle: industry.caseStudies.subtitle,
          studies: industry.caseStudies.studies,
        }}
      />

    </div>
  )
}

export default IndustriesDetailPage