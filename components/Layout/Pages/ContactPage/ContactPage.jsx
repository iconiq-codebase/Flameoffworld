import ContactFormSection from "./ContactFormSection/ContactFormSection"
import ContactHero from "./ContactHero/ContactHero"
import MapSection from "./MapSection/MapSection"
import OfficeAddresses from "./OfficeAddress/OfficeAddresses"

const ContactPage = () => {
    return (
        <div>
            <ContactHero />
            <OfficeAddresses />
            <ContactFormSection />
            <MapSection />
        </div>
    )
}

export default ContactPage