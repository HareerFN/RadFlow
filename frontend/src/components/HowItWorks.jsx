import Step from "./Step";

const steps = [
    {
        id: 1,
        number: "01",
        title: "Upload",
        description: "Add an X-ray of the fracture."
    },
    {
        id: 2,
        number: "02",
        title: "Reconstruct",
        description: "Create an illustration of the proposed repair."
    },
    {
        id: 3,
        number: "03",
        title: "Review",
        description: "Compare the stages with your patient."     
    }
];

export default function HowItWorks() {
    return (
        <section className="how-it-works" id="how-it-works">
            <h2 className="how-it-works-label">
                How it works
            </h2>

            <ol className="steps-container">
                {steps.map((step) => (
                    <Step
                        key={step.id}
                        number={step.number}
                        title={step.title}
                        description={step.description}
                    />
                ))}
            </ol>

            <p className="disclaimer">
                Illustrations are for patient education only.
                They do not predict individual outcomes.
            </p>
        </section>
    );
}
