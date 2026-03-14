function Sidebar({ page, setPage, apiStatus }) {
    const links = [
        { id: "dashboard", label: "Dashboard" },
        { id: "users",     label: "Users" },
        { id: "exercises", label: "Exercises" },
        { id: "log",       label: "Log Workout" },
    ];

    return (
        <aside className="sidebar">
            <div className="logo">
                IRON<span>TRACKER</span>
            </div>

            {links.map((l) => (
                <button
                    key={l.id}
                    className={`nav-item ${page === l.id ? "active" : ""}`}
                    onClick={() => setPage(l.id)}
                >
                    <span className="nav-dot"></span>
                    {l.label}
                </button>
            ))}

            <div className="sidebar-footer">
                <div className="label">API</div>
                <div className={`api-status ${apiStatus}`}>
                    {apiStatus === "online"
                        ? "Connected"
                        : apiStatus === "offline"
                            ? "Offline"
                            : "Connecting..."}
                </div>
            </div>
        </aside>
    );
}

export default Sidebar;