import { useParams, Link } from "react-router-dom";
import { projects } from "./Projects";

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === Number(id));

  if (!project) {
    return (
      <div>
        <h1>Төсөл олдсонгүй</h1>
        <Link to="/projects">← Буцах</Link>
      </div>
    );
  }

  return (
    <div>
      <div className="head">
        <h1>{project.name}</h1>
        <Link to="/projects" className="btn">← Буцах</Link>
      </div>

      <div className="card">
        <p>{project.desc}</p>
        <p className="muted">Due {project.due}</p>
        <p className="muted">Явц: {project.progress}%</p>
        <div style={{ background: "var(--line)", borderRadius: 99, height: 8 }}>
          <div
            style={{
              width: `${project.progress}%`,
              background: "var(--brand)",
              borderRadius: 99,
              height: 8,
            }}
          />
        </div>
      </div>
    </div>
  );
}