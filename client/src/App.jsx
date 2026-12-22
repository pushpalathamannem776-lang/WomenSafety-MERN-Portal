
import { useState } from "react";

import "./App.css";

import Resources from "./Resources";
import EmergencyHelp from "./EmergencyHelp";
import UserProfile from "./UserProfile";
import Login from "./Login";
import AdminDashboard from "./AdminDashboard";

function App() {
  const [search, setSearch] = useState("");
  const [activePage, setActivePage] = useState("home");

  const getSavedUser = () => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  };

  const [user, setUser] = useState(getSavedUser);

  // LOGIN
  const handleLogin = (loggedInUser, token) => {
    setUser(loggedInUser);

    if (token) {
      localStorage.setItem("token", token);
    }

    localStorage.setItem("user", JSON.stringify(loggedInUser));
    setActivePage("home");
  };

  // PROFILE UPDATE
  const handleProfileUpdate = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    setActivePage("home");
  };

  const isAdmin = user?.role === "admin";

  return (
    <div className="App">

      {/* HEADER */}
      <header className="header">
        <h1>SheSupport ❤️</h1>
        <p>Empowering Women Through Knowledge and Support</p>
      </header>

      {/* NAVIGATION */}
      <nav className="navbar">
        <button onClick={() => setActivePage("home")}>
          Home
        </button>

        <button onClick={() => setActivePage("resources")}>
          Resources
        </button>

        <button onClick={() => setActivePage("emergency")}>
          Emergency Help
        </button>

        {user && (
          <button onClick={() => setActivePage("profile")}>
            My Profile
          </button>
        )}

        <button onClick={() => setActivePage("admin")}>
          Admin Dashboard
        </button>

        {user ? (
          <>
            <span className="navbar-user">
              Welcome, {user.name}
            </span>

            <button onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <button onClick={() => setActivePage("login")}>
            Login / Register
          </button>
        )}
      </nav>

      {/* HOME PAGE */}
      {activePage === "home" && (
        <main>
          <section className="hero-section">
            <h2>Welcome to SheSupport</h2>

            <p>
              A safe space to learn about women's rights,
              government schemes, emergency services
              and support resources.
            </p>

            <button onClick={() => setActivePage("resources")}>
              Explore Resources
            </button>
          </section>

          <section className="home-features">
            <div className="feature-card">
              <h3>📚 Women's Rights</h3>
              <p>
                Learn about women's rights and legal protection.
              </p>
            </div>

            <div className="feature-card">
              <h3>🆘 Emergency Support</h3>
              <p>
                Find important emergency helpline information.
              </p>
            </div>

            <div className="feature-card">
              <h3>💗 Awareness</h3>
              <p>
                Explore useful schemes and support organizations.
              </p>
            </div>
          </section>

          <Resources search={search} setSearch={setSearch} />

          <EmergencyHelp />
        </main>
      )}

      {/* RESOURCES PAGE */}
      {activePage === "resources" && (
        <Resources search={search} setSearch={setSearch} />
      )}

      {/* EMERGENCY PAGE */}
      {activePage === "emergency" && (
        <EmergencyHelp />
      )}

      {/* PROFILE PAGE */}
      {activePage === "profile" && user && (
        <UserProfile onProfileUpdate={handleProfileUpdate} />
      )}

      {/* LOGIN PAGE */}
      {activePage === "login" && !user && (
        <Login
          onLogin={handleLogin}
          onClose={() => setActivePage("home")}
        />
      )}

      {/* ADMIN DASHBOARD */}
      {activePage === "admin" && isAdmin && (
        <AdminDashboard />
      )}

      {/* ACCESS DENIED */}
      {activePage === "admin" && !isAdmin && (
        <section className="access-denied">
          <h2>Access Denied</h2>
          <p>Only administrators can access this page.</p>

          <button onClick={() => setActivePage("home")}>
            Go Home
          </button>
        </section>
      )}

      {/* FOOTER */}
      <footer className="footer">

        <div className="footer-container">

          <div className="footer-section">
            <h2>SheSupport ❤️</h2>

            <p>
              Empowering women through knowledge,
              awareness, safety and support.
            </p>

            <p className="footer-highlight">
              Every Woman Deserves Safety and Respect.
            </p>
          </div>

          <div className="footer-section">
            <h3>Quick Links</h3>

            <button onClick={() => setActivePage("home")}>
              Home
            </button>

            <button onClick={() => setActivePage("resources")}>
              Resources
            </button>

            <button onClick={() => setActivePage("emergency")}>
              Emergency Help
            </button>

            {user && (
              <button onClick={() => setActivePage("profile")}>
                My Profile
              </button>
            )}

            <button onClick={() => setActivePage("admin")}>
              Admin Dashboard
            </button>
          </div>

          <div className="footer-section">
            <h3>Our Mission</h3>

            <p>Women's Rights Awareness</p>
            <p>Legal Protection Information</p>
            <p>Government Support Schemes</p>
            <p>Emergency Assistance</p>
          </div>

          <div className="footer-section footer-contact">
            <h3>Contact & Support</h3>

            <p>📧 Support: Contact your website administrator</p>
            <p>🛡️ Stay Safe. Stay Strong.</p>
            <p>💗 Together We Can Make a Difference.</p>
          </div>

        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <p>© 2026 SheSupport. All Rights Reserved.</p>
          <p>Made with ❤️ for Women's Safety and Empowerment</p>
        </div>

      </footer>

    </div>
  );
}

export default App;




