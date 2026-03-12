import axios from "../utils/axiosConfig"
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import "./LoginPage.css"

function AdminLogin() {
    const navigate = useNavigate()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)

    const login = async () => {
        setLoading(true)
        try {
            const auth = btoa(`${email}:${password}`)
            await axios.post("/auth/login-admin", {
                email,
                password
            }, {
                headers: { 'Authorization': `Basic ${auth}` }
            })
            localStorage.setItem('auth', auth)
            localStorage.setItem('role', 'ADMIN')
            navigate("/admin-dashboard")
        } catch (error) {
            console.error("Login Error:", error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <span className="login-logo">🔐</span>
                    <h1>Admin Portal</h1>
                    <p>Welcome back! Please login to continue.</p>
                </div>

                <div className="login-form">
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <div className="input-wrapper">
                            <input
                                id="email"
                                type="email"
                                placeholder="Enter admin email"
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
                                placeholder="••••••••"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    <button
                        className="login-btn"
                        onClick={login}
                        disabled={loading || !email || !password}
                    >
                        {loading ? "Authenticating..." : "Sign In"}
                    </button>
                </div>

                <div className="login-footer">
                    Don't have an admin account?
                    <Link to="/admin-register">Register here</Link>
                </div>
            </div>
        </div>
    )
}

export default AdminLogin