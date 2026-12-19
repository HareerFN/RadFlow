export default function Step({
    number,
    title,
    description
}) { 
    return (
        <li className="step">
            <div className="step-header">
                <span className="step-number">{number}</span>
                <h3 className="step-title">{title}</h3>
            </div>

            <p className="step-description">{description}</p>
        </li>
    );
}
