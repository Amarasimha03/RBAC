import axios from "../utils/axiosConfig"
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import "./LoginPage.css"

function AdminRegister() {
    const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)

    const register = async () => {
        setLoading(true)
        try {
            await axios.post("/auth/register-admin", {
                email,
                password
            })
            navigate("/admin-login")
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
                    <span className="login-logo">🚀</span>
                    <h1>Create Admin</h1>
                    <p>Set up a new administrator account.</p>
                </div>

                <div className="login-form">
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <div className="input-wrapper">
                            <input
                                id="email"
                                type="email"
                                placeholder="Choose an admin email"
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
                                placeholder="Create a strong password"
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
                        {loading ? "Creating Account..." : "Register Admin"}
                    </button>
                </div>

                <div className="login-footer">
                    Already have an account? 
                    <Link to="/admin-login">Go to Login</Link>
                </div>
            </div>
        </div>
    )
}

export default AdminRegister