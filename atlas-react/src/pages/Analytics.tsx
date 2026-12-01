import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const visitors = [
  { day: "Mon", value: 1200 },
  { day: "Tue", value: 1800 },
  { day: "Wed", value: 1500 },
  { day: "Thu", value: 2200 },
  { day: "Fri", value: 2600 },
  { day: "Sat", value: 1900 },
  { day: "Sun", value: 1400 },
];

const tasksByStatus = [
  { status: "Todo", count: 4 },
  { status: "In Progress", count: 5 },
  { status: "Done", count: 7 },
];

const stats = [
  { label: "Visitors", value: "12,480" },
  { label: "Conversion", value: "3.2%" },
  { label: "Revenue", value: "$8,920" },
];

export default function Analytics() {
  return (
    <div>
      <div className="head">
        <h1>Analytics</h1>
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
          <h3>Visitors this week</h3>
          <div style={{ width: "100%", height: 260 }}>
            <ResponsiveContainer>
              <LineChart data={visitors}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="#1747d6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3>Tasks by status</h3>
          <div style={{ width: "100%", height: 260 }}>
            <ResponsiveContainer>
              <BarChart data={tasksByStatus}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="status" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#1747d6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}