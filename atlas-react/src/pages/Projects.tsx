import { Link } from "react-router-dom";

export const projects = [
  {
    id: 1,
    name: "Website Redesign",
    due: "Dec 12",
    progress: 65,
    desc: "Шинэ landing page болон брэндийн шинэчлэл.",
  },
  {
    id: 2,
    name: "Mobile App",
    due: "Jan 20",
    progress: 30,
    desc: "iOS болон Android аппликейшн хөгжүүлэлт.",
  },
  {
    id: 3,
    name: "API Migration",
    due: "Feb 3",
    progress: 10,
    desc: "Хуучин API-г шинэ архитектур руу шилжүүлэх.",
  },
];

export default function Projects() {
  return (
    <div>
      <div className="head">
        <h1>Projects</h1>
        <button className="btn primary">+ New Project</button>
      </div>

      <div className="grid g3">
        {projects.map((p) => (
          <Link
            key={p.id}
            to={`/projects/${p.id}`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div className="card">
              <h3>{p.name}</h3>
              <p className="muted">Due {p.due}</p>
              <p className="muted">{p.progress}% дууссан</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
