import { NavLink } from "react-router-dom";

const items = [
  { label: "Overview", to: "/overview", sub: true },
  { label: "My Tasks", to: "/", sub: true, badge: 6 },
  { label: "Activity", to: "/activity", sub: true },
  { label: "Projects", to: "/projects" },
  { label: "Tasks", to: "/tasks" },
  { label: "Calendar", to: "/calendar" },
  { label: "Analytics", to: "/analytics" },
  { label: "Team", to: "/team" },
  { label: "Files", to: "/files" },
  { label: "Integrations", to: "/integrations" },
  { label: "Settings", to: "/settings" },
];

export default function Sidebar() {
  return (
    <aside>
      <div className="logo">⦿ Atlas</div>
      <a>
        Dashboard <span>⌃</span>
      </a>
      {items.map((i) => (
        <NavLink
          key={i.label}
          to={i.to}
          end={i.to === "/"}
          className={({ isActive }) =>
            `${i.sub ? "sub " : ""}${isActive ? "active" : ""}`
          }
        >
          {i.label}
          {i.badge && <span className="badge">{i.badge}</span>}
        </NavLink>
        
      ))}
    </aside>
    
  );
}
