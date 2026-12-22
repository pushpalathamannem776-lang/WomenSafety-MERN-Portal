
import { useState } from "react";
import "./UserAuth.css";

function UserAuth() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setMessage("Please fill in all required fields.");
      return;
    }

    if (!isLogin && !formData.name.trim()) {
      setMessage("Please enter your full name.");
      return;
    }

    if (formData.password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    if (!isLogin && formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setMessage(
      isLogin
        ? "Login form validated successfully!"
        : "Registration form validated successfully!"
    );
  };

  const switchMode = () => {
    setIsLogin(!isLogin);
    setMessage("");
    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: ""
    });
  };

  return (
    <section className="user-auth">

      <div className="auth-container">

        <div className="auth-welcome">
          <h1>SheSupport ❤️</h1>

          <h2>
            Your Voice Matters.
            <br />
            Your Rights Matter.
          </h2>

          <p>
            Join SheSupport and discover information,
            resources and support for women's empowerment.
          </p>
        </div>

        <div className="auth-form">

          <h2>
            {isLogin ? "Welcome Back!" : "Create Account"}
          </h2>

          <p>
            {isLogin
              ? "Login to access your account."
              : "Register to become a SheSupport member."}
          </p>

          <form onSubmit={handleSubmit}>

            {!isLogin && (
              <div className="auth-input">
                <label>Full Name</label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
            )}

            <div className="auth-input">
              <label>Email Address</label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="auth-input">
              <label>Password</label>

              <div className="password-field">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={8}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {!isLogin && (
              <div className="auth-input">
                <label>Confirm Password</label>

                <input
                  type={showPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>
            )}

            {isLogin && (
              <div className="forgot-password">
                <a href="#forgot-password">
                  Forgot Password?
                </a>
              </div>
            )}

            {message && (
              <p className="auth-message" role="status">
                {message}
              </p>
            )}

            <button type="submit" className="auth-submit">
              {isLogin ? "Login" : "Create Account"}
            </button>

          </form>

          <div className="auth-switch">
            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}

            <button type="button" onClick={switchMode}>
              {isLogin ? "Register" : "Login"}
            </button>
          </div>

        </div>

      </div>

    </section>
  );
}

export default UserAuth;
