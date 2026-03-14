import { useState } from "react";
import { apiFetch } from "../api";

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

function Exercises({ exercises, setExercises }) {
    const [showForm, setShowForm] = useState(false);
    const [name, setName] = useState("");
    const [muscleGroup, setMuscleGroup] = useState("");
    const [description, setDescription] = useState("");
    const [msg, setMsg] = useState(null);

    function showMsg(text, type) {
        setMsg({ text, type });
        setTimeout(() => setMsg(null), 4000);
    }

    async function handleSubmit() {
        if (!name || !muscleGroup) { showMsg("Please fill required fields", "error"); return; }
        try {
            const e = await apiFetch("/exercises", "POST", { name, muscleGroup, description });
            setExercises((prev) => [...prev, e]);
            setName(""); setMuscleGroup(""); setDescription("");
            setShowForm(false);
            showMsg("Exercise added successfully", "success");
        } catch (e) {
            showMsg("Error: " + e.message, "error");
        }
    }

    return (
        <>
            <div className="section-header">
                <div>
                    <div className="page-title">Exercises</div>
                    <div className="page-sub">Exercise library</div>
                </div>
                <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
                    + Add Exercise
                </button>
            </div>

            {msg && <div className={msg.type === "success" ? "success-bar" : "error-bar"}>{msg.text}</div>}

            {showForm && (
                <div className="card" style={{ marginBottom: "1.5rem" }}>
                    <div className="card-title">New Exercise</div>
                    <div className="form-grid">
                        <div className="form-group">
                            <label>Name</label>
                            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Bench Press" />
                        </div>
                        <div className="form-group">
                            <label>Muscle Group</label>
                            <select value={muscleGroup} onChange={(e) => setMuscleGroup(e.target.value)}>
                                <option value="">Select...</option>
                                <option>Chest</option>
                                <option>Legs</option>
                                <option>Back</option>
                                <option>Shoulders</option>
                                <option>Arms</option>
                                <option>Core</option>
                            </select>
                        </div>
                        <div className="form-group full">
                            <label>Description</label>
                            <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Barbell bench press on flat bench" />
                        </div>
                    </div>
                    <div style={{ display: "flex", gap: "0.75rem", marginTop: "1rem" }}>
                        <button className="btn btn-primary" onClick={handleSubmit}>Save Exercise</button>
                        <button className="btn btn-ghost" onClick={() => setShowForm(false)}>Cancel</button>
                    </div>
                </div>
            )}

            <div className="card">
                <table className="table">
                    <thead>
                    <tr>
                        <th>Exercise</th>
                        <th>Muscle Group</th>
                        <th>Description</th>
                    </tr>
                    </thead>
                    <tbody>
                    {exercises.length === 0 ? (
                        <tr><td colSpan="3"><div className="empty">No exercises found</div></td></tr>
                    ) : (
                        exercises.map((e) => (
                            <tr key={e.id}>
                                <td style={{ fontWeight: 500 }}>{e.name}</td>
                                <td><span className={`badge ${getBadgeClass(e.muscleGroup)}`}>{e.muscleGroup || "—"}</span></td>
                                <td style={{ color: "var(--muted)", fontSize: "0.82rem" }}>{e.description || "—"}</td>
                            </tr>
                        ))
                    )}
                    </tbody>
                </table>
            </div>
        </>
    );
}

export default Exercises;