import { useMemo, useState } from "react";
import api from "../utils/axiosInstance";
import toast from "react-hot-toast";

export default function Register() {
  const [mode, setMode] = useState("Customer"); // Customer | Distributor
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  // customer fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // distributor fields
  const [baseUrl, setBaseUrl] = useState("");
  const [apiUrl, setApiUrl] = useState("");

  // validators
  const emailOk = useMemo(() => {
    const e = email.trim();
    // simple check: has @ and has something after dot
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  }, [email]);

  const passwordOk = useMemo(() => {
    // must contain at least 1 letter and 1 number (letters+numbers allowed, 6+ chars)
    // If you want allow special chars too, tell me.
    return /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/.test(password);
  }, [password]);

  const submit = async () => {
    setMsg("");

    if (!emailOk) {
      toast.error("Please enter a valid email (example: name@gmail.com)");
      setMsg("Invalid email format.");
      return;
    }

    if (!passwordOk) {
      toast.error("Password must contain letters and numbers (min 6 chars).");
      setMsg("Password must contain letters and numbers (min 6 chars).");
      return;
    }

    setBusy(true);

    try {
      if (mode === "Customer") {
        await api.post("/auth/register", {
          name,
          email,
          password,
          role: "Customer",
        });

        const m = "Customer registered successfully! You can login now.";
        setMsg(m);
        toast.success(m);
      } else {
        await api.post("/auth/register-distributor", {
          name,
          email,
          password,
          baseUrl,
          apiUrl,
        });

        const m = "Distributor registered successfully! You can login now.";
        setMsg(m);
        toast.success(m);
      }

      // clear inputs after success
      setName("");
      setEmail("");
      setPassword("");
      setBaseUrl("");
      setApiUrl("");
    } catch (e) {
      const serverMsg =
        e?.response?.data?.message ||
        e?.response?.data?.error ||
        e?.response?.data ||
        "Registration failed! Please try again.";

      setMsg(String(serverMsg));
      toast.error(String(serverMsg));
    } finally {
      setBusy(false);
    }
  };

  const canSubmit = !busy && name.trim() && email.trim() && password.trim() && emailOk && passwordOk;

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 520, margin: "40px auto" }}>
        <div className="space">
          <h2 className="h1">Register</h2>

          <select
            className="input"
            style={{ width: 180 }}
            value={mode}
            onChange={(e) => setMode(e.target.value)}
          >
            <option value="Customer">Customer</option>
          </select>
        </div>

        {msg && (
          <div className="muted" style={{ marginBottom: 12, color: msg.includes("Invalid") ? "#dc2626" : undefined }}>
            {msg}
          </div>
        )}

        <div className="row">
          <div style={{ flex: 1, minWidth: 220 }}>
            <label>Name</label>
            <input
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
            />
          </div>

          <div style={{ flex: 1, minWidth: 220 }}>
            <label>Email</label>
            <input
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
            />
            {!emailOk && email.length > 0 && (
              <div style={{ marginTop: 6, fontSize: 12, color: "#dc2626", fontWeight: 700 }}>
                Please enter a valid email (example: name@gmail.com)
              </div>
            )}
          </div>
        </div>

        <div style={{ marginTop: 12 }}>
          <label>Password</label>
          <input
            className="input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Min 6 chars, letters + numbers"
          />
          {!passwordOk && password.length > 0 && (
            <div style={{ marginTop: 6, fontSize: 12, color: "#dc2626", fontWeight: 700 }}>
              Password must contain letters and numbers (min 6 chars). Example: abc123
            </div>
          )}
        </div>

        {mode === "Distributor" && (
          <div className="row" style={{ marginTop: 12 }}>
            <div style={{ flex: 1, minWidth: 220 }}>
              <label>Base URL (optional)</label>
              <input
                className="input"
                value={baseUrl}
                onChange={(e) => setBaseUrl(e.target.value)}
                placeholder="https://example.com"
              />
            </div>
            <div style={{ flex: 1, minWidth: 220 }}>
              <label>API URL (optional)</label>
              <input
                className="input"
                value={apiUrl}
                onChange={(e) => setApiUrl(e.target.value)}
                placeholder="https://api.example.com"
              />
            </div>
          </div>
        )}

        <div style={{ marginTop: 16 }}>
          <button className="btn" disabled={!canSubmit} onClick={submit}>
            {busy ? "Creating..." : "Create account"}
          </button>

          {!canSubmit && (email || password) && (
            <div className="muted" style={{ marginTop: 10 }}>
              Fix the validation errors to enable the button.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
