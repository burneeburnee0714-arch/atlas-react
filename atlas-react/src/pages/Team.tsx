import { useState } from "react";

interface Member {
  id: number;
  name: string;
  role: string;
}

export default function Team() {
  const [members, setMembers] = useState<Member[]>([
    { id: 1, name: "Reyhan Adinata", role: "Lead Product" },
    { id: 2, name: "Sara Lee", role: "Designer" },
    { id: 3, name: "Tom Park", role: "Developer" },
  ]);
  const [query, setQuery] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("");

  const addMember = () => {
    if (!name.trim()) return;
    const newMember: Member = {
      id: Date.now(),
      name: name.trim(),
      role: role.trim() || "Member",
    };
    setMembers([...members, newMember]);
    setName("");
    setRole("");
  };

  const removeMember = (id: number) => {
    setMembers(members.filter((m) => m.id !== id));
  };

  const q = query.toLowerCase();
  const visible = members.filter((m) => {
    const inName = m.name.toLowerCase().includes(q);
    const inRole = m.role.toLowerCase().includes(q);
    return inName || inRole;
  });

  return (
    <div>
      <div className="head">
        <h1>Team</h1>
        <input
          placeholder="Search members..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>Invite member</h3>
        <div className="bar">
          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            placeholder="Role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />
          <button className="btn primary" onClick={addMember}>
            + Add
          </button>
        </div>
      </div>

      <div className="grid g3">
        {visible.map((m) => (
          <div className="card" key={m.id}>
            <div className="user" style={{ marginLeft: 0, marginBottom: 10 }}>
              <div className="avatar">{m.name[0]}</div>
              <div>
                {m.name}
                <small>{m.role}</small>
              </div>
            </div>
            <button className="btn" onClick={() => removeMember(m.id)}>
              Remove
            </button>
          </div>
        ))}
        {visible.length === 0 ? <p className="muted">No members found.</p> : null}
      </div>
    </div>
  );
}