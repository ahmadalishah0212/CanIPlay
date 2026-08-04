import "../styles/Navbar.css";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);

    return (

        <section id="nav">

            <nav>

                <div className="nav-container">

                    <Link to="/" className="logo">
                        CanIPlay
                    </Link>

                    <div
                        className="hamburger"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        {menuOpen ? "✕" : "☰"}
                    </div>

                    <div className={`mobile-menu ${menuOpen ? "active" : ""}`}>

                        <div className="main-links">

                            <a
                                href="#Home"
                                onClick={() => setMenuOpen(false)}
                            >
                                <strong>Home</strong>
                            </a>

                            <a
                                href="#Browse"
                                onClick={() => setMenuOpen(false)}
                            >
                                <strong>Browse</strong>
                            </a>

                            <a
                                href="#Compatibility"
                                onClick={() => setMenuOpen(false)}
                            >
                                <strong>Compatibility</strong>
                            </a>

                        </div>

                        <div className="auth-links">

                            <Link
                                to="/login"
                                onClick={() => setMenuOpen(false)}
                            >
                                <strong>Login</strong>
                            </Link>

                            <Link
                                to="/register"
                                onClick={() => setMenuOpen(false)}
                            >
                                <strong>Register</strong>
                            </Link>

                        </div>

                    </div>

                </div>

            </nav>

        </section>

    );

}