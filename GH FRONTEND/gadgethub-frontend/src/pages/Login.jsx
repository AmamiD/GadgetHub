import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login as loginApi } from "../api/authService";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const { refreshUser } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async () => {
    setErr("");
    setBusy(true);

    try {
      await loginApi({ email, password }); // backend sets session/cookie
      const me = await refreshUser();      // fetch /auth/me

      toast.success(`Login successful! Welcome ${me?.name || ""}`.trim());

      if (me.role === "Customer") navigate("/products");
      else if (me.role === "Admin") navigate("/admin");
      else if (me.role === "Distributor") navigate("/distributor");
      else navigate("/products");
    } catch (e) {
      const msg =
        e?.response?.data?.message ||
        e?.response?.data ||
        "Invalid email or password";

    
      toast.error(`Login failed! `);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 420, margin: "40px auto" }}>
        <h2 className="h1">Login</h2>

        {err && (
          <div className="muted" style={{ color: "#dc2626", marginBottom: 10 }}>
            {err}
          </div>
        )}

        <div style={{ marginBottom: 12 }}>
          <label>Email</label>
          <input
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
          />
        </div>

        <div style={{ marginBottom: 14 }}>
          <label>Password</label>
          <input
            className="input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="********"
          />
        </div>

        <button
          className="btn"
          onClick={handleLogin}
          disabled={busy || !email || !password}
        >
          {busy ? "Logging in..." : "Login"}
        </button>
      </div>
    </div>
  );
}
