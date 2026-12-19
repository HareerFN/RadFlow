import Button from "./Button"

export default function NavBar({ disabled = false }) {
    return (
        <nav className="navbar">
            <a href="/" className="navbar-logo">
            Rad<span className="navbar-logo-highlight">Flow</span>
            </a>

            {!disabled && (
                <div className="navbar-links">
                    <a href="#how-it-works">How it works</a>

                    <Button className="dark" to="/coming-soon">
                        Open RadFlow →
                    </Button>
                </div>
            )}
        </nav>
    );
}