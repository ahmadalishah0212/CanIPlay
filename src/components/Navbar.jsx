import "../styles/Navbar.css";
import { Link } from "react-router-dom";
export default function Navbar() {
    return (
        <section id="nav">
            <nav>
                <div className="nav-container">

                    <Link to="/" className="logo">
                        CanIPlay
                    </Link>

                    <div className="main-links">
                        <a href="#Home"><strong>Home</strong></a>
                        <a href="#Browse"><strong>Browse</strong></a>
                        <a href="#Compatibility"><strong>Compatibility</strong></a>
                    </div>

                    <div className="auth-links">
                        <Link to="/login"><b>Login</b></Link>
                        <Link to="/register"><b>Register</b></Link>
                    </div>

                </div>
            </nav>
        </section>
    );
}