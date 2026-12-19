import NavBar from "../components/NavBar";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import Footer from "../components/Footer";

export default function LandingPage() {
    return (
        <>
            <NavBar />
            <main>
                <Hero />
                <HowItWorks />
            </main>
            <Footer />
        </>
    )
}
