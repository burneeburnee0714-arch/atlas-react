import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Settings() {
  const navigate = useNavigate();
  const [name, setName] = useState("Reyhan Adinata");
  const [email, setEmail] = useState("reyhan@example.com");
  const [dark, setDark] = useState(
    document.documentElement.getAttribute("data-theme") === "dark"
  );
  const [saved, setSaved] = useState(false);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.setAttribute("data-theme", next ? "dark" : "light");
  };

  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const logout = () => {
    localStorage.removeItem("auth");
    navigate("/login");
  };

  return (
    <div>
      <div className="head">
        <h1>Settings</h1>
      </div>

      <div className="grid g2">
        <div className="card">
          <h3>Profile</h3>
          <p className="muted">Name</p>
          <input value={name} onChange={(e) => setName(e.target.value)} />
          <p className="muted">Email</p>
          <input value={email} onChange={(e) => setEmail(e.target.value)} />
          <p>
            <button className="btn primary" onClick={save}>
              Save
            </button>{" "}
            {saved ? <span className="muted">Saved!</span> : null}
          </p>
        </div>

        <div className="card">
          <h3>Appearance</h3>
          <p className="muted">Theme</p>
          <button className="btn" onClick={toggleTheme}>
            {dark ? "Switch to light" : "Switch to dark"}
          </button>

          <h3 style={{ marginTop: 24 }}>Account</h3>
          <button className="btn" onClick={logout}>
            Log out
          </button>
        </div>
      </div>
    </div>
  );
}