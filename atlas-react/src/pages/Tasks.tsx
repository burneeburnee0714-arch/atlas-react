import { useState } from "react";

type Status = "Todo" | "In Progress" | "Done";

interface Task {
  id: number;
  title: string;
  status: Status;
}

const nextStatus: Record<Status, Status> = {
  Todo: "In Progress",
  "In Progress": "Done",
  Done: "Todo",
};

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: "Design landing page", status: "In Progress" },
    { id: 2, title: "Fix login bug", status: "Todo" },
    { id: 3, title: "Write API docs", status: "Done" },
  ]);
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState<Status | "All">("All");

  const addTask = () => {
    if (!title.trim()) return;
    setTasks([
      ...tasks,
      { id: Date.now(), title: title.trim(), status: "Todo" },
    ]);
    setTitle("");
  };

  const cycleStatus = (id: number) =>
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, status: nextStatus[t.status] } : t,
      ),
    );

  const removeTask = (id: number) => setTasks(tasks.filter((t) => t.id !== id));

  const visible =
    filter === "All" ? tasks : tasks.filter((t) => t.status === filter);

  return (
    <div>
      <div className="head">
        <h1>Tasks</h1>
      </div>

      <div className="bar">
        <input
          placeholder="Шинэ task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
        />
        <button className="btn primary" onClick={addTask}>
          + Нэмэх
        </button>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as Status | "All")}
        >
          <option value="All">Бүгд</option>
          <option value="Todo">Todo</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>
      </div>

      <div className="grid g3">
        {visible.map((t) => (
          <div className="card" key={t.id}>
            <h3>{t.title}</h3>
            <p className="muted">{t.status}</p>
            <button className="btn" onClick={() => cycleStatus(t.id)}>
              Статус солих
            </button>{" "}
            <button className="btn" onClick={() => removeTask(t.id)}>
              Устгах
            </button>
          </div>
        ))}
        {visible.length === 0 && <p className="muted">Task алга.</p>}
      </div>
    </div>
  );
}
