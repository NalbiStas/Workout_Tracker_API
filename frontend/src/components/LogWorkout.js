import { useState } from "react";
import { apiFetch } from "../api";

function LogWorkout({ users, exercises }) {
    const [userId, setUserId] = useState("");
    const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
    const [notes, setNotes] = useState("");
    const [sessionId, setSessionId] = useState(null);
    const [loggedExercises, setLoggedExercises] = useState([]);
    const [exerciseId, setExerciseId] = useState("");
    const [sets, setSets] = useState(3);
    const [reps, setReps] = useState(10);
    const [weightKg, setWeightKg] = useState(0);
    const [msg, setMsg] = useState(null);

    function showMsg(text, type) {
        setMsg({ text, type });
        setTimeout(() => setMsg(null), 4000);
    }

    async function handleCreateSession() {
        if (!userId || !date) { showMsg("Please select a user and date", "error"); return; }
        try {
            const s = await apiFetch(`/users/${userId}/sessions`, "POST", {
                date, notes, userId: parseInt(userId),
            });
            setSessionId(s.id);
            setLoggedExercises([]);
            showMsg(`Session #${s.id} created!`, "success");
        } catch (e) {
            showMsg("Error: " + e.message, "error");
        }
    }

    async function handleAddExercise() {
        if (!exerciseId) { showMsg("Please select an exercise", "error"); return; }
        try {
            await apiFetch(`/sessions/${sessionId}/exercises`, "POST", {
                exerciseId: parseInt(exerciseId),
                sets: parseInt(sets),
                reps: parseInt(reps),
                weightKg: parseFloat(weightKg),
            });
            const ex = exercises.find((e) => e.id === parseInt(exerciseId));
            setLoggedExercises((prev) => [
                ...prev,
                { name: ex?.name || "Exercise", sets, reps, weightKg },
            ]);
            setExerciseId(""); setSets(3); setReps(10); setWeightKg(0);
            showMsg("Exercise added!", "success");
        } catch (e) {
            showMsg("Error: " + e.message, "error");
        }
    }

    return (
        <>
            <div className="page-title">Log Workout</div>
            <div className="page-sub">Record a new training session</div>

            {msg && <div className={msg.type === "success" ? "success-bar" : "error-bar"}>{msg.text}</div>}

            <div className="two-col" style={{ alignItems: "start" }}>
                {/* Session form */}
                <div className="card">
                    <div className="card-title">Session Details</div>
                    <div className="form-grid">
                        <div className="form-group full">
                            <label>Athlete</label>
                            <select value={userId} onChange={(e) => setUserId(e.target.value)} disabled={!!sessionId}>
                                <option value="">Select user...</option>
                                {users.map((u) => (
                                    <option key={u.id} value={u.id}>{u.name}</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group full">
                            <label>Date</label>
                            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} disabled={!!sessionId} />
                        </div>
                        <div className="form-group full">
                            <label>Notes</label>
                            <input value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Morning session, felt strong..." disabled={!!sessionId} />
                        </div>
                    </div>
                    {!sessionId ? (
                        <button className="btn btn-primary" style={{ marginTop: "1rem", width: "100%" }} onClick={handleCreateSession}>
                            Create Session
                        </button>
                    ) : (
                        <div className="success-bar" style={{ marginTop: "1rem", marginBottom: 0 }}>
                            Session #{sessionId} active
                        </div>
                    )}
                </div>

                {/* Exercise panel */}
                <div className="card">
                    <div className="card-title">
                        {sessionId ? `Exercises — Session #${sessionId}` : "Add Exercises"}
                    </div>

                    {!sessionId ? (
                        <div style={{ color: "var(--muted)", fontSize: "0.85rem" }}>
                            Create a session first, then add exercises here.
                        </div>
                    ) : (
                        <>
                            {/* Logged exercises list */}
                            {loggedExercises.length > 0 && (
                                <div style={{ marginBottom: "1rem" }}>
                                    {loggedExercises.map((e, i) => (
                                        <div key={i} style={{ background: "#0f0f0f", borderRadius: "6px", padding: "0.7rem", marginBottom: "0.5rem" }}>
                                            <div style={{ fontWeight: 500, fontSize: "0.88rem" }}>{e.name}</div>
                                            <div style={{ color: "var(--muted)", fontSize: "0.78rem", marginTop: "2px" }}>
                                                {e.sets} sets × {e.reps} reps @ {e.weightKg}kg
                                            </div>
                                        </div>
                                    ))}
                                    <div className="divider" />
                                </div>
                            )}

                            {/* Add exercise form */}
                            <div className="form-grid">
                                <div className="form-group full">
                                    <label>Exercise</label>
                                    <select value={exerciseId} onChange={(e) => setExerciseId(e.target.value)}>
                                        <option value="">Select...</option>
                                        {exercises.map((e) => (
                                            <option key={e.id} value={e.id}>{e.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Sets</label>
                                    <input type="number" value={sets} min="1" onChange={(e) => setSets(e.target.value)} />
                                </div>
                                <div className="form-group">
                                    <label>Reps</label>
                                    <input type="number" value={reps} min="1" onChange={(e) => setReps(e.target.value)} />
                                </div>
                                <div className="form-group full">
                                    <label>Weight (kg)</label>
                                    <input type="number" value={weightKg} min="0" step="0.5" onChange={(e) => setWeightKg(e.target.value)} />
                                </div>
                            </div>
                            <button className="btn btn-primary" style={{ marginTop: "1rem", width: "100%" }} onClick={handleAddExercise}>
                                + Add Exercise
                            </button>
                        </>
                    )}
                </div>
            </div>
        </>
    );
}

export default LogWorkout;
