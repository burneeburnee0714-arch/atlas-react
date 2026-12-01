import { useState } from "react";

interface App {
  id: number;
  name: string;
  desc: string;
  connected: boolean;
}

export default function Integrations() {
  const [apps, setApps] = useState<App[]>([
    { id: 1, name: "Slack", desc: "Send notifications to channels.", connected: true },
    { id: 2, name: "GitHub", desc: "Link commits to tasks.", connected: false },
    { id: 3, name: "Google Drive", desc: "Attach files from Drive.", connected: false },
    { id: 4, name: "Figma", desc: "Preview designs in tasks.", connected: true },
  ]);

  const toggle = (id: number) => {
    setApps(
      apps.map((a) => (a.id === id ? { ...a, connected: !a.connected } : a))
    );
  };

  const count = apps.filter((a) => a.connected).length;

  return (
    <div>
      <div className="head">
        <h1>Integrations</h1>
        <span className="muted">
          {count} of {apps.length} connected
        </span>
      </div>

      <div className="grid g2">
        {apps.map((a) => (
          <div className="card" key={a.id}>
            <h3>{a.name}</h3>
            <p className="muted">{a.desc}</p>
            <button
              className={a.connected ? "btn" : "btn primary"}
              onClick={() => toggle(a.id)}
            >
              {a.connected ? "Disconnect" : "Connect"}
            </button>{" "}
            {a.connected ? <span className="badge">Connected</span> : null}
          </div>
        ))}
      </div>
    </div>
  );
}