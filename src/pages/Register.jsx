import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../services/auth";
import "../styles/Register.css";

export default function Register() {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [confirmPassword, setConfirmPassword] = useState("");

    const [message, setMessage] = useState("");

    function handleSubmit(e) {

        e.preventDefault();

        if (password !== confirmPassword) {

            setMessage("Passwords do not match.");

            return;

        }

        const result = registerUser(

            username,

            email,

            password

        );

        setMessage(result.message);

        if (result.success) {

            setTimeout(() => {

                navigate("/login");

            }, 1000);

        }

    }

    return (

        <div className="register-page">

            <div className="register-overlay">

                <div className="register-box">

                    <img

                        src="/logo.png"

                        alt="CanIPlay"

                        className="register-logo"

                    />

                    <h1>Create Account</h1>

                    <p className="register-subtitle">

                        Join CanIPlay and instantly discover
                        games compatible with your PC.

                    </p>

                    <form

                        className="register-form"

                        onSubmit={handleSubmit}

                    >

                        <input

                            type="text"

                            placeholder="Username"

                            value={username}

                            onChange={(e) =>
                                setUsername(e.target.value)
                            }

                            required

                        />

                        <input

                            type="email"

                            placeholder="Email Address"

                            value={email}

                            onChange={(e) =>
                                setEmail(e.target.value)
                            }

                            required

                        />

                        <input

                            type="password"

                            placeholder="Password"

                            value={password}

                            onChange={(e) =>
                                setPassword(e.target.value)
                            }

                            required

                        />

                        <input

                            type="password"

                            placeholder="Confirm Password"

                            value={confirmPassword}

                            onChange={(e) =>
                                setConfirmPassword(e.target.value)
                            }

                            required

                        />

                        <button type="submit">

                            Create Account

                        </button>

                    </form>

                    {

                        message &&

                        <p className="register-error">

                            {message}

                        </p>

                    }

                    <p className="register-login">

                        Already have an account?

                        <Link to="/login">

                            Login

                        </Link>

                    </p>

                </div>

            </div>

        </div>

    );

}