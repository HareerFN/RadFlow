import Button from "./Button"
import WaveGraphic from "./WaveGraphic";

export default function Hero() {
    return (
        <section className="hero">

            <div className="hero-content">
                <span className="hero-label">Patient Education</span>
                <h1 className="hero-title">Explain surgery<span className="hero-title-highlight"> in pictures</span></h1>
                <p className="hero-paragraph">
                    RadFlow turns X-rays into illustrations doctors 
                    can use to show the fracture, explain the repair, 
                    and discuss what healing may look like.
                </p>
                <Button className="hero" to="/coming-soon">Start Visualization</Button>
            </div>

            <div className="hero-visual">
                <WaveGraphic />
            </div>
        </section>
    );
}