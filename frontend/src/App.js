import { useState, useEffect } from "react";
import { apiFetch } from "./api";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Users from "./components/Users";
import Exercises from "./components/Exercises";
import LogWorkout from "./components/LogWorkout";
import "./App.css";

function App() {
    const [page, setPage] = useState("dashboard");
    const [users, setUsers] = useState([]);
    const [exercises, setExercises] = useState([]);
    const [apiStatus, setApiStatus] = useState("connecting");

    useEffect(() => {
        async function loadAll() {
            try {
                const u = await apiFetch("/users");
                const e = await apiFetch("/exercises");
                console.log("Users:", u);
                console.log("Exercises:", e);
                setUsers(u);
                setExercises(e);
                setApiStatus("online");
            } catch (err) {
                console.error("API error:", err);
                setApiStatus("offline");
            }
        }
        loadAll();
    }, []);

    const pages = {
        dashboard: <Dashboard users={users} exercises={exercises} />,
        users: <Users users={users} setUsers={setUsers} />,
        exercises: <Exercises exercises={exercises} setExercises={setExercises} />,
        log: <LogWorkout users={users} exercises={exercises} />,
    };

    return (
        <div className="app">
            <Sidebar page={page} setPage={setPage} apiStatus={apiStatus} />
            <main className="main">{pages[page]}</main>
        </div>
    );
}

export default App;