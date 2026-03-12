import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">
          <span className="dashboard-title-icon">🏛️</span>
          Welcome to RBAC Application
        </h1>
        <p className="dashboard-subtitle">Select your portal to manage permissions and users effectively.</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem", marginTop: "1rem" }}>
        
        <section className="section-card">
          <div className="section-card-header">
            <h3 className="section-title">👑 Admin Portal</h3>
            <span className="section-count">Management</span>
          </div>
          <p style={{ color: "var(--text-secondary)", marginBottom: "1.5rem", fontSize: "0.9rem" }}>
            Access administrative tools, manage user roles, and monitor system activities.
          </p>
          <div style={{ display: "flex", gap: "1rem" }}>
            <Link to="/admin-login" className="btn btn-primary" style={{ flex: 1 }}>Login</Link>
            <Link to="/admin-register" className="btn btn-ghost" style={{ flex: 1 }}>Register</Link>
          </div>
        </section>

        <section className="section-card">
          <div className="section-card-header">
            <h3 className="section-title">👤 User Portal</h3>
            <span className="section-count">Standard</span>
          </div>
          <p style={{ color: "var(--text-secondary)", marginBottom: "1.5rem", fontSize: "0.9rem" }}>
            View your profile, manage personal settings, and access shared resources.
          </p>
          <div style={{ display: "flex", gap: "1rem" }}>
            <Link to="/user-login" className="btn btn-primary" style={{ flex: 1 }}>Login</Link>
            <Link to="/user-register" className="btn btn-ghost" style={{ flex: 1 }}>Register</Link>
          </div>
        </section>

      </div>
    </div>
  );
}

export default Home;
