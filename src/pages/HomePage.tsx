import Hero from "../sections/Hero/Hero";
import Models from "../sections/Models/Models";
import Philosophy from "../sections/Philosophy/Philosophy";
import ConfigurationCTA from "../sections/ConfigurationCTA/ConfigurationCTA";

export default function HomePage() {
    return (
        <>
            <Hero />
            <Models />
            <Philosophy />
            <ConfigurationCTA />
        </>
    );
}