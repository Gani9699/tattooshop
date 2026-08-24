import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";


function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

 const handleLogin = async (e) => {
  e.preventDefault();

  setError("");
  setLoading(true);

  try {
    const response = await api.post("/auth/login", {
      email,
      password,
    });

    console.log("LOGIN RESPONSE:", response.data);

    const token = response.data.token;

    if (!token) {
      setError("Login successful, but JWT token was not received.");
      return;
    }

    

    localStorage.setItem("token", token);

console.log(
  "TOKEN SAVED:",
  localStorage.getItem("token")
);

// Decode JWT payload
const payload = JSON.parse(
  atob(token.split(".")[1])
);

console.log("LOGIN ROLE:", payload.role);

if (payload.role === "ADMIN") {
  navigate("/admin");
} else {
  navigate("/dashboard");
}

  } catch (error) {
    console.error("LOGIN ERROR:", error);
    console.error("STATUS:", error.response?.status);
    console.error("DATA:", error.response?.data);

    setError(
      error.response?.data?.message ||
      error.response?.data ||
      "Login failed"
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <main className="auth-page">
      
      <div className="auth-card">

        <h1>Welcome Back</h1>
        <p>Login to your InkVerse account</p>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && (
            <p className="auth-error">
              {error}
            </p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

      </div>
    </main>
  );
}

export default Login;