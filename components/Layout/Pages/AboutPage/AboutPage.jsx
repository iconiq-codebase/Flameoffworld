import AboutHero from "./AboutHero/AboutHero"
import CertificationsAwards from "./CertificationsAwards/CertificationsAwards"
import ChairmanMessage from "./ChairmanMessage/ChairmanMessage"
import CompanyOverview from "./CompanyOverview/CompanyOverview"
import GlobalPresence from "./GlobalPresence/GlobalPresence"
import ManufacturingFacilities from "./ManufacturingFacilities/ManufacturingFacilities"
import MissionVision from "./MissionVision/MissionVision"

const AboutPage = () => {
    return (
        <div>
            <AboutHero />
            <CompanyOverview />
            <ChairmanMessage />
            <MissionVision />
            <ManufacturingFacilities />
            <GlobalPresence />
            <CertificationsAwards />
        </div>
    )
}

export default AboutPage