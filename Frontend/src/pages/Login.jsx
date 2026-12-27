import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleLogin = async (e) => {
  e.preventDefault();

  const email = e.target.email.value;
  const password = e.target.password.value;

  try {
    const response = await fetch(
      "http://localhost:5000/api/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      }
    );

    const data = await response.json();

    if (response.ok) {
      alert(data.message);
      navigate("/dashboard");
    } else {
      alert(data.error);
    }
  } catch (error) {
    console.error(error);
    alert("Unable to connect to the server.");
  }
};

  const handleForgotPassword = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/reset-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: forgotEmail,
            newPassword: newPassword,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        setShowForgotPassword(false);
        setForgotEmail("");
        setNewPassword("");
      } else {
        alert(data.error);
      }
    } catch (error) {
      console.error(error);
      alert("Unable to connect to the server.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>AI-Enhanced Coding Tutor</h1>

        {!showForgotPassword ? (
          <>
            <h2>Login</h2>

            <form onSubmit={handleLogin}>
              <input
                type="email"
                name="email"
                placeholder="Email"
                required
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                required
              />

              <button type="submit">Login</button>
            </form>

            <p
              onClick={() => setShowForgotPassword(true)}
              style={{ cursor: "pointer" }}
            >
              Forgot Password?
            </p>

            <Link to="/register">Create Account</Link>
          </>
        ) : (
          <>
            <h2>Reset Password</h2>

            <form onSubmit={handleForgotPassword}>
              <input
                type="email"
                placeholder="Registered Email"
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                required
              />

              <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />

              <button type="submit">Reset Password</button>
            </form>

            <p
              onClick={() => setShowForgotPassword(false)}
              style={{ cursor: "pointer" }}
            >
              Back to Login
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default Login;