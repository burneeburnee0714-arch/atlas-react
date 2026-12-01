import { useState } from "react";
import NewTaskModal from "../components/NewTaskModal";

type Status = "Todo" | "In Progress" | "Done";
type Priority = "Low" | "Medium" | "High";

interface Task {
  id: number;
  title: string;
  status: Status;
  priority: Priority;
}

const STATUSES: Status[] = ["Todo", "In Progress", "Done"];
const PRIORITIES: Priority[] = ["Low", "Medium", "High"];

const initialTasks: Task[] = [
  {
    id: 1,
    title: "Design landing page",
    status: "In Progress",
    priority: "High",
  },
  { id: 2, title: "Fix login bug", status: "Todo", priority: "High" },
  { id: 3, title: "Write API docs", status: "Done", priority: "Low" },
  { id: 4, title: "Prepare sprint demo", status: "Todo", priority: "Medium" },
  {
    id: 5,
    title: "Review pull requests",
    status: "In Progress",
    priority: "Medium",
  },
  { id: 6, title: "Update onboarding flow", status: "Todo", priority: "Low" },
];

export default function MyTasks() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [status, setStatus] = useState<Status | "">("");
  const [priority, setPriority] = useState<Priority | "">("");
  const [query, setQuery] = useState("");
  const [showModal, setShowModal] = useState(false);

  const addTask = (title: string, st: string) => {
    const newTask: Task = {
      id: Date.now(),
      title,
      status: st as Status,
      priority: "Medium",
    };
    setTasks([newTask, ...tasks]);
  };

  const removeTask = (id: number) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const changeStatus = (id: number, st: Status) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, status: st } : t)));
  };

  const q = query.toLowerCase();
  const visible = tasks.filter((t) => {
    const matchStatus = status === "" || t.status === status;
    const matchPriority = priority === "" || t.priority === priority;
    const matchQuery = t.title.toLowerCase().includes(q);
    return matchStatus && matchPriority && matchQuery;
  });

  const countOf = (st: Status) => tasks.filter((t) => t.status === st).length;

  return (
    <div>
      <div className="head">
        <h1>My Tasks</h1>
        <button className="btn primary" onClick={() => setShowModal(true)}>
          + Create New Task
        </button>
      </div>

      <div className="grid g3">
        {STATUSES.map((s) => (
          <div className="card" key={s}>
            <p className="muted">{s}</p>
            <h1>{countOf(s)}</h1>
          </div>
        ))}
      </div>

      <div className="bar">
        <input
          placeholder="Search tasks..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as Status | "")}
        >
          <option value="">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority | "")}
        >
          <option value="">All priorities</option>
          {PRIORITIES.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>

      <div className="card">
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr className="muted" style={{ textAlign: "left" }}>
              <th style={{ padding: 8 }}>Task</th>
              <th style={{ padding: 8 }}>Status</th>
              <th style={{ padding: 8 }}>Priority</th>
              <th style={{ padding: 8 }}></th>
            </tr>
          </thead>
          <tbody>
            {visible.map((t) => (
              <tr key={t.id} style={{ borderTop: "1px solid var(--line)" }}>
                <td style={{ padding: 8 }}>{t.title}</td>
                <td style={{ padding: 8 }}>
                  <select
                    value={t.status}
                    onChange={(e) =>
                      changeStatus(t.id, e.target.value as Status)
                    }
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
                <td style={{ padding: 8 }}>{t.priority}</td>
                <td style={{ padding: 8 }}>
                  <button className="btn" onClick={() => removeTask(t.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {visible.length === 0 ? <p className="muted">No tasks found.</p> : null}
      </div>

      {showModal ? (
        <NewTaskModal onClose={() => setShowModal(false)} onCreate={addTask} />
      ) : null}
    </div>
  );
}
