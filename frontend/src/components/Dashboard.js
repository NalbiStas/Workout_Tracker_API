function getBadgeClass(mg) {
    if (!mg) return "badge-default";
    const m = mg.toLowerCase();
    if (m.includes("chest"))    return "badge-chest";
    if (m.includes("leg"))      return "badge-legs";
    if (m.includes("back"))     return "badge-back";
    if (m.includes("shoulder")) return "badge-shoulders";
    if (m.includes("arm"))      return "badge-arms";
    return "badge-default";
}

function initials(name) {
    return name
        ? name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2)
        : "??";
}

function Dashboard({ users, exercises }) {
    const muscleGroups = ["Chest", "Legs", "Back", "Shoulders", "Arms"];

    return (
        <>
            <div className="page-title">Dashboard</div>
            <div className="page-sub">Welcome back — here's your overview</div>

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-label">Total Users</div>
                    <div className="stat-value red">{users.length}</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">Exercises</div>
                    <div className="stat-value">{exercises.length}</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">Muscle Groups</div>
                    <div className="stat-value">
                        {new Set(exercises.map((e) => e.muscleGroup).filter(Boolean)).size}
                    </div>
                </div>
            </div>

            <div className="two-col">
                <div className="card">
                    <div className="card-title">Recent Users</div>
                    {users.length === 0 ? (
                        <div className="empty">No users yet</div>
                    ) : (
                        users.slice(0, 5).map((u) => (
                            <div
                                key={u.id}
                                className="flex"
                                style={{ padding: "0.7rem 0", borderBottom: "1px solid #1a1a1a" }}
                            >
                                <div className="avatar">{initials(u.name)}</div>
                                <div>
                                    <div style={{ fontSize: "0.88rem" }}>{u.name}</div>
                                    <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>
                                        {u.email}
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="card">
                    <div className="card-title">Muscle Groups</div>
                    {muscleGroups.map((mg) => {
                        const count = exercises.filter(
                            (e) => e.muscleGroup && e.muscleGroup.toLowerCase().includes(mg.toLowerCase())
                        ).length;
                        return (
                            <div
                                key={mg}
                                style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    padding: "0.65rem 0",
                                    borderBottom: "1px solid #1a1a1a",
                                }}
                            >
                                <span className={`badge ${getBadgeClass(mg)}`}>{mg}</span>
                                <span
                                    style={{
                                        fontFamily: "'Bebas Neue', sans-serif",
                                        fontSize: "1.2rem",
                                        color: "var(--muted)",
                                    }}
                                >
                  {count}
                </span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </>
    );
}

export default Dashboard;