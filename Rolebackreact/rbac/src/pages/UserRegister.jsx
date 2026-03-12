import axios from "../utils/axiosConfig"
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import "./LoginPage.css"

function UserRegister() {
    const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)

    const register = async () => {
        setLoading(true)
        try {
            await axios.post("/auth/register-user", {
                email,
                password
            })
            navigate("/user-login")
        } catch (error) {
            console.error("Registration Failed:", error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <span className="login-logo">✨</span>
                    <h1>User Registration</h1>
                    <p>Join us today! It only takes a minute.</p>
                </div>

                <div className="login-form">
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <div className="input-wrapper">
                            <input
                                id="email"
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <div className="input-wrapper">
                            <input
                                id="password"
                                type="password"
                                placeholder="Create a password"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    <button 
                        className="login-btn register-btn" 
                        onClick={register}
                        disabled={loading || !email || !password}
                    >
                        {loading ? "Creating Account..." : "Register"}
                    </button>
                </div>

                <div className="login-footer">
                    Already have an account? 
                    <Link to="/user-login">Go to Login</Link>
                </div>
            </div>
        </div>
    )
}

export default UserRegister