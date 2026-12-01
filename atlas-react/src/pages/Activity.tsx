import { useState } from "react";

type Kind = "task" | "project" | "team";

interface Item {
  id: number;
  kind: Kind;
  text: string;
  who: string;
  time: string;
}

const items: Item[] = [
  { id: 1, kind: "task", text: "moved Design landing page to In Progress", who: "Reyhan", time: "10 min ago" },
  { id: 2, kind: "task", text: "created Fix login bug", who: "Sara", time: "1 hour ago" },
  { id: 3, kind: "project", text: "updated Website Redesign progress to 65%", who: "Tom", time: "3 hours ago" },
  { id: 4, kind: "team", text: "joined the team", who: "Sara", time: "Yesterday" },
  { id: 5, kind: "task", text: "completed Write API docs", who: "Reyhan", time: "Yesterday" },
  { id: 6, kind: "project", text: "created API Migration", who: "Tom", time: "2 days ago" },
];

export default function Activity() {
  const [filter, setFilter] = useState<Kind | "all">("all");

  const visible = filter === "all" ? items : items.filter((i) => i.kind === filter);

  return (
    <div>
      <div className="head">
        <h1>Activity</h1>
        <select value={filter} onChange={(e) => setFilter(e.target.value as Kind | "all")}>
          <option value="all">All</option>
          <option value="task">Tasks</option>
          <option value="project">Projects</option>
          <option value="team">Team</option>
        </select>
      </div>

      <div className="card">
        {visible.map((i) => (
          <div key={i.id} className="user" style={{ marginBottom: 14, marginLeft: 0 }}>
            <div className="avatar">{i.who[0]}</div>
            <div>
              <strong>{i.who}</strong> {i.text}
              <small>{i.time}</small>
            </div>
          </div>
        ))}
        {visible.length === 0 && <p className="muted">No activity.</p>}
      </div>
    </div>
  );
}