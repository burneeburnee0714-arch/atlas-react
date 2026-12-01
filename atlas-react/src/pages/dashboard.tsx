import { Link } from "react-router-dom";
import { projects } from "./Projects";

const stats = [
  { label: "Total tasks", value: 12 },
  { label: "In progress", value: 5 },
  { label: "Done", value: 7 },
];

const recent = [
  { id: 1, text: "Design landing page updated", time: "10 min ago" },
  { id: 2, text: "Fix login bug added", time: "1 hour ago" },
  { id: 3, text: "Write API docs completed", time: "Yesterday" },
];

export default function Dashboard() {
  return (
    <div>
      <div className="head">
        <h1>Overview</h1>
        <Link to="/tasks" className="btn primary">
          View tasks
        </Link>
      </div>

      <div className="grid g3">
        {stats.map((s) => (
          <div className="card" key={s.label}>
            <p className="muted">{s.label}</p>
            <h1>{s.value}</h1>
          </div>
        ))}
      </div>

      <div className="grid g2">
        <div className="card">
          <h3>Projects</h3>
          {projects.map((p) => (
            <div key={p.id} style={{ marginBottom: 14 }}>
              <Link
                to={`/projects/${p.id}`}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                {p.name}
              </Link>
              <p className="muted">{p.progress}% done</p>
              <div style={{ background: "var(--line)", borderRadius: 99, height: 6 }}>
                <div
                  style={{
                    width: `${p.progress}%`,
                    background: "var(--brand)",
                    borderRadius: 99,
                    height: 6,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="card">
          <h3>Recent activity</h3>
          {recent.map((r) => (
            <div key={r.id} style={{ marginBottom: 12 }}>
              <div>{r.text}</div>
              <small className="muted">{r.time}</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}