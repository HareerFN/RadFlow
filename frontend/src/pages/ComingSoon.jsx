import { Link } from "react-router-dom";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import WaveGraphic from "../components/WaveGraphic";

export default function ComingSoon() {
    return (
        <>
            <NavBar disabled />
            <main className="coming-soon">
                <div className="coming-soon-wave">
                    <WaveGraphic />
                </div>
                <span className="hero-label">RadFlow</span>
                <h1>Coming <span>Soon</span></h1>
                <p>
                    We're building a new way to explain
                    surgical procedures through visualization.
                </p>
                <Link className="Button Button-dark" to="/">
                    <span aria-hidden="true">←</span> Back to home
                </Link>
            </main>
            <Footer />
        </>
    );
}
