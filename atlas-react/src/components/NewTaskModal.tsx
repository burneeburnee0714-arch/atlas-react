import { useState } from "react";

interface Props {
  onClose: () => void;
  onCreate: (title: string, status: string) => void;
}

export default function NewTaskModal({ onClose, onCreate }: Props) {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("Todo");

  const submit = () => {
    if (!title.trim()) return;
    onCreate(title.trim(), status);
    onClose();
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.4)",
        display: "grid",
        placeItems: "center",
        zIndex: 100,
      }}
    >
      <div
        className="card"
        onClick={(e) => e.stopPropagation()}
        style={{ width: 400, maxWidth: "90%" }}
      >
        <h3>Create New Task</h3>
        <p className="muted">Title</p>
        <input
          autoFocus
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Task name"
        />
        <p className="muted">Status</p>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="Todo">Todo</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>
        <p>
          <button className="btn primary" onClick={submit}>
            Create
          </button>{" "}
          <button className="btn" onClick={onClose}>
            Cancel
          </button>
        </p>
      </div>
    </div>
  );
}