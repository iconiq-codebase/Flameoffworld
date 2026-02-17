import Certifications from "./Certifications/Certifications"
import CompanyDetails from "./CompanyDetails/CompanyDetails"
import CTASection from "./CTASection/CTASection"
import FeaturedProjects from "./FeaturedProjects/FeaturedProjects"
import HomeHero from "./HomeHero/HomeHero"
import IndustriesServed from "./IndustriesServed/IndustriesServed"

const HomePage = () => {
  return (
    <div>
      <HomeHero />
      <CompanyDetails />
      <IndustriesServed />
      <Certifications />
      <FeaturedProjects />
      <CTASection />
    </div>
  )
}

export default HomePage