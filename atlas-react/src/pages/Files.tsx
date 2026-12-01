import { useState } from "react";

interface FileItem {
  id: number;
  name: string;
  type: string;
  size: string;
}

export default function Files() {
  const [files, setFiles] = useState<FileItem[]>([
    { id: 1, name: "Brief.pdf", type: "PDF", size: "1.2 MB" },
    { id: 2, name: "Wireframe.fig", type: "Design", size: "8.4 MB" },
    { id: 3, name: "Report.xlsx", type: "Sheet", size: "320 KB" },
    { id: 4, name: "Logo.png", type: "Image", size: "96 KB" },
  ]);
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");

  const removeFile = (id: number) => {
    setFiles(files.filter((f) => f.id !== id));
  };

  const q = query.toLowerCase();
  const visible = files.filter((f) => {
    const matchName = f.name.toLowerCase().includes(q);
    const matchType = type === "All" || f.type === type;
    return matchName && matchType;
  });

  return (
    <div>
      <div className="head">
        <h1>Files</h1>
        <button className="btn primary">Upload</button>
      </div>

      <div className="bar">
        <input
          placeholder="Search files..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="All">All</option>
          <option value="PDF">PDF</option>
          <option value="Design">Design</option>
          <option value="Sheet">Sheet</option>
          <option value="Image">Image</option>
        </select>
      </div>

      <div className="grid g3">
        {visible.map((f) => (
          <div className="card" key={f.id}>
            <h3>{f.name}</h3>
            <p className="muted">
              {f.type} · {f.size}
            </p>
            <button className="btn" onClick={() => removeFile(f.id)}>
              Delete
            </button>
          </div>
        ))}
        {visible.length === 0 ? <p className="muted">No files found.</p> : null}
      </div>
    </div>
  );
}