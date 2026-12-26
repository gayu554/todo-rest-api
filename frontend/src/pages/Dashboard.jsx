import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const [filter, setFilter] = useState("all");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const API_URL = `${import.meta.env.VITE_API_URL}/api/todos`;

    const getHeaders = () => ({
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
        }
    });

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    const handleError = (err) => {
        if (err.response?.status === 401) {
            logout();
        } else {
            setError("Something went wrong");
        }
    };

    const fetchTasks = async () => {
        try {
            setLoading(true);
            const res = await axios.get(API_URL, getHeaders());
            setTasks(res.data);
            setError("");
        } catch (err) {
            handleError(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const addTask = async () => {
        if (!title.trim()) return;

        try {
            await axios.post(
                API_URL,
                { title: title.trim() },
                getHeaders()
            );

            setTitle("");
            fetchTasks();
        } catch (err) {
            handleError(err);
        }
    };

    const toggleTask = async (task) => {
        try {
            await axios.put(
                `${API_URL}/${task._id}`,
                { completed: !task.completed },
                getHeaders()
            );

            fetchTasks();
        } catch (err) {
            handleError(err);
        }
    };

    const editTask = async (task) => {
        const newTitle = prompt("Edit Task", task.title);

        if (!newTitle?.trim()) return;

        try {
            await axios.put(
                `${API_URL}/${task._id}`,
                { title: newTitle.trim() },
                getHeaders()
            );

            fetchTasks();
        } catch (err) {
            handleError(err);
        }
    };

    const deleteTask = async (id) => {
        try {
            await axios.delete(
                `${API_URL}/${id}`,
                getHeaders()
            );

            fetchTasks();
        } catch (err) {
            handleError(err);
        }
    };

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = tasks.length - completed;

    const filteredTasks = tasks.filter(task => {
        if (filter === "completed") return task.completed;
        if (filter === "pending") return !task.completed;
        return true;
    });

    return (
        <div style={{ padding: "30px" }}>
            <h1>To-Do Dashboard</h1>

            <button onClick={logout}>Logout</button>

            <h3>Total Tasks: {tasks.length}</h3>
            <h3>Completed Tasks: {completed}</h3>
            <h3>Pending Tasks: {pending}</h3>

            <hr />

            <input
                type="text"
                placeholder="Enter new task"
                value={title}
                onChange={e => setTitle(e.target.value)}
                onKeyDown={e => {
                    if (e.key === "Enter") addTask();
                }}
            />

            <button onClick={addTask}>Add Task</button>

            <hr />

            <button onClick={() => setFilter("all")}>
                All
            </button>

            <button onClick={() => setFilter("completed")}>
                Completed
            </button>

            <button onClick={() => setFilter("pending")}>
                Pending
            </button>

            {loading && <p>Loading tasks...</p>}

            {error && <p>{error}</p>}

            {!loading && filteredTasks.length === 0 && (
                <p>No tasks found</p>
            )}

            {filteredTasks.map(task => (
                <div
                    key={task._id}
                    style={{ margin: "15px 0" }}
                >
                    <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleTask(task)}
                    />

                    <span
                        style={{
                            margin: "10px",
                            textDecoration: task.completed
                                ? "line-through"
                                : "none"
                        }}
                    >
                        {task.title}
                    </span>

                    <button onClick={() => editTask(task)}>
                        Edit
                    </button>

                    <button onClick={() => deleteTask(task._id)}>
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
}

export default Dashboard;