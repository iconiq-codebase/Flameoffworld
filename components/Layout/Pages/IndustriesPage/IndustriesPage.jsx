import AirportsSection from "./AirportsSection/AirportsSection"
import CommercialBuildingsSection from "./CommercialBuildingsSection/CommercialBuildingsSection"
import GovernmentProjectsSection from "./GovernmentProjectsSection/GovernmentProjectsSection"
import HospitalsSection from "./HospitalsSection/HospitalsSection"
import IndustriesHero from "./IndustriesHero/IndustriesHero"
import ManufacturingSection from "./ManufacturingSection/ManufacturingSection"
import OilGasSection from "./OilGasSection/OilGasSection"

const IndustriesPage = () => {
    return (
        <div>
            <IndustriesHero />
            <OilGasSection />
            <AirportsSection />
            <HospitalsSection />
            <ManufacturingSection />
            <CommercialBuildingsSection />
            <GovernmentProjectsSection />
        </div>
    )
}

export default IndustriesPage