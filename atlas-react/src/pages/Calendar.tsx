import { useState } from "react";

const events: Record<string, string[]> = {
  "2026-11-18": ["Team standup"],
  "2026-11-20": ["Design review"],
  "2026-11-25": ["Sprint planning"],
};

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const pad = (n: number) => String(n).padStart(2, "0");

export default function Calendar() {
  const [cursor, setCursor] = useState(new Date(2026, 10, 1)); // November 2026
  const year = cursor.getFullYear();
  const month = cursor.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const offset = (new Date(year, month, 1).getDay() + 6) % 7; // Monday first

  const cells: (number | null)[] = [
    ...Array(offset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const title = cursor.toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });
  const move = (d: number) => setCursor(new Date(year, month + d, 1));

  return (
    <div>
      <div className="head">
        <h1>Calendar</h1>
        <div className="bar">
          <button className="btn" onClick={() => move(-1)}>
            ←
          </button>
          <strong>{title}</strong>
          <button className="btn" onClick={() => move(1)}>
            →
          </button>
        </div>
      </div>

      <div className="card">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(7, 1fr)",
            gap: 6,
          }}
        >
          {weekdays.map((w) => (
            <div key={w} className="muted" style={{ textAlign: "center" }}>
              {w}
            </div>
          ))}
          {cells.map((day, idx) => {
            const key = day ? `${year}-${pad(month + 1)}-${pad(day)}` : "";
            const list = day ? events[key] || [] : [];
            return (
              <div
                key={idx}
                style={{
                  minHeight: 80,
                  padding: 6,
                  border: day ? "1px solid var(--line)" : "none",
                  borderRadius: 8,
                }}
              >
                {day && <div className="muted">{day}</div>}
                {list.map((e) => (
                  <div
                    key={e}
                    className="badge"
                    style={{ display: "block", marginTop: 4 }}
                  >
                    {e}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
