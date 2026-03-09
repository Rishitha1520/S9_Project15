import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setRole }) {
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      const { username, password } = credentials;

      if (username === "admin" && password === "admin123") {
        completeLogin("admin", "/admin");
      } else if (username === "user" && password === "user123") {
        completeLogin("user", "/user");
      } else {
        setError("Invalid username or password.");
        setIsLoading(false);
      }
    }, 1000);
  };

  const completeLogin = (role, path) => {
    localStorage.setItem("role", role);
    setRole(role);
    setIsLoading(false);
    navigate(path);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f766e, #14b8a6)", // FULL TEAL
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        className="card shadow-lg p-4"
        style={{
          maxWidth: "400px",
          width: "100%",
          borderRadius: "15px",
        }}
      >
        <h2 className="text-center mb-4 fw-bold" style={{ color: "#0f766e" }}>
          Welcome Back
        </h2>

        {error && (
          <div className="alert alert-danger py-2" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Username</label>
            <input
              name="username"
              type="text"
              className="form-control"
              placeholder="Enter username"
              value={credentials.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <input
              name="password"
              type="password"
              className="form-control"
              placeholder="Enter password"
              value={credentials.password}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="btn w-100 d-flex justify-content-center align-items-center text-white"
            style={{ backgroundColor: "#0f766e" }}   // TEAL BUTTON
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span
                  className="spinner-border spinner-border-sm me-2"
                  role="status"
                ></span>
                Logging in...
              </>
            ) : (
              "Login"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;