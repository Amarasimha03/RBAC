import { BrowserRouter, Routes, Route, useNavigate, useLocation } from "react-router-dom"
import "./index.css"
import "./App.css"

import AdminLogin from "./pages/AdminLogin"
import AdminRegister from "./pages/AdminRegister"
import AdminDashboard from "./pages/AdminDashboard"
import UserLogin from "./pages/UserLogin"
import UserRegister from "./pages/UserRegister"
import UserDashboard from "./pages/UserDashboard"
import Home from "./pages/Home"

function AppContent() {
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    // Clear any auth tokens
    localStorage.removeItem('auth')
    localStorage.removeItem('role')
    navigate("/")
  }

  // Hide logout on home page
  const showLogout = location.pathname !== "/"

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="app-header-left">
          <span className="app-logo">🛡️ RBAC Portal</span>
        </div>
        <div className="app-header-right">
          <nav className="role-indicator">
            {showLogout && (
              <button className="btn-logout" onClick={handleLogout}>
                🚪 Logout
              </button>
            )}
            {!showLogout && <span className="role-indicator-label">Ready to Secure</span>}
          </nav>
        </div>
      </header>

      <main className="app-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin-register" element={<AdminRegister />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/user-login" element={<UserLogin />} />
          <Route path="/user-register" element={<UserRegister />} />
          <Route path="/user-dashboard" element={<UserDashboard />} />
        </Routes>
      </main>
    </div>
  )
}

function App() {

  return (

    <BrowserRouter>
      <AppContent />
    </BrowserRouter>

  )

}

export default App