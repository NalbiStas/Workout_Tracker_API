import { useState } from "react";
import { apiFetch } from "../api";

function initials(name) {
    return name
        ? name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2)
        : "??";
}

function Users({ users, setUsers }) {
    const [showForm, setShowForm] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [msg, setMsg] = useState(null);

    function showMsg(text, type) {
        setMsg({ text, type });
        setTimeout(() => setMsg(null), 4000);
    }

    async function handleSubmit() {
        if (!name || !email) { showMsg("Please fill all fields", "error"); return; }
        try {
            const u = await apiFetch("/users", "POST", { name, email });
            setUsers((prev) => [...prev, u]);
            setName("");
            setEmail("");
            setShowForm(false);
            showMsg("User created successfully", "success");
        } catch (e) {
            showMsg("Error: " + e.message, "error");
        }
    }

    return (
        <>
            <div className="section-header">
                <div>
                    <div className="page-title">Users</div>
                    <div className="page-sub">Manage athlete profiles</div>
                </div>
                <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
                    + Add User
                </button>
            </div>

            {msg && <div className={msg.type === "success" ? "success-bar" : "error-bar"}>{msg.text}</div>}

            {showForm && (
                <div className="card" style={{ marginBottom: "1.5rem" }}>
                    <div className="card-title">New User</div>
                    <div className="form-grid">
                        <div className="form-group">
                            <label>Name</label>
                            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" />
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="john@example.com" />
                        </div>
                    </div>
                    <div style={{ display: "flex", gap: "0.75rem", marginTop: "1rem" }}>
                        <button className="btn btn-primary" onClick={handleSubmit}>Save User</button>
                        <button className="btn btn-ghost" onClick={() => setShowForm(false)}>Cancel</button>
                    </div>
                </div>
            )}

            <div className="card">
                <table className="table">
                    <thead>
                    <tr>
                        <th>Athlete</th>
                        <th>Email</th>
                        <th>ID</th>
                    </tr>
                    </thead>
                    <tbody>
                    {users.length === 0 ? (
                        <tr><td colSpan="3"><div className="empty">No users found</div></td></tr>
                    ) : (
                        users.map((u) => (
                            <tr key={u.id}>
                                <td>
                                    <div className="flex">
                                        <div className="avatar">{initials(u.name)}</div>
                                        {u.name}
                                    </div>
                                </td>
                                <td style={{ color: "var(--muted)" }}>{u.email}</td>
                                <td><span className="tag">#{u.id}</span></td>
                            </tr>
                        ))
                    )}
                    </tbody>
                </table>
            </div>
        </>
    );
}

export default Users;