import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = () => {
    if (!email.trim() || !password.trim()) {
      setError("Email and password are required.");
      return;
    }
    localStorage.setItem("auth", "true");
    navigate("/");
  };

  return (
    <div style={{ maxWidth: 360, margin: "80px auto" }}>
      <div className="card">
        <h1>Login</h1>
        <p className="muted">Email</p>
        <input value={email} onChange={(e) => setEmail(e.target.value)} />
        <p className="muted">Password</p>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error ? <p className="muted">{error}</p> : null}
        <p>
          <button className="btn primary" onClick={submit}>
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
}
