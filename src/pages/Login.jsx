import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../services/auth";
import "../styles/Login.css";

export default function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [message, setMessage] = useState("");

    function handleSubmit(e) {

        e.preventDefault();

        const result = loginUser(
            email,
            password
        );

        if (result.success) {

            navigate("/");

        }

        else {

            setMessage(result.message);

        }

    }

    return (
        <div className="login-page">

            <div className="login-overlay">

                <div className="login-box">

                    <img
                        src="/logo.png"
                        alt="CanIPlay Logo"
                        className="login-logo"
                    />

                    <h1>Welcome Back</h1>

                    <p className="login-subtitle">
                        Sign in to continue to CanIPlay
                    </p>

                    <form
                        className="login-form"
                        onSubmit={handleSubmit}
                    >

                        <input
                            type="email"
                            placeholder="Email Address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <button type="submit">
                            Login
                        </button>

                    </form>

                    <p className="login-error">
                        {message}
                    </p>

                    <p className="login-register">

                        Don't have an account?

                        <Link to="/register">
                            Register
                        </Link>

                    </p>

                </div>

            </div>

        </div>
    );

}