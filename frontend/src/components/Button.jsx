import { Link } from "react-router-dom";

export default function Button ({
    children,
    className,
    onClick,
    disabled = false,
    to
}) {
    const classes = `Button Button-${className}`;

    if (to && !disabled) {
        return (
            <Link to={to} className={classes}>
                {children}
            </Link>
        );
    }
    return (
        <button
        type="button"
        className = {classes}
        disabled = {disabled}
        onClick = {onClick}
        >
        {children}
        </button>
    );
}