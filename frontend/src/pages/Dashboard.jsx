import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:5000/api/todos";

function Dashboard() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const config = () => ({
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
        }
    });

    const handleError = (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("token");
            navigate("/login", { replace: true });
        } else {
            setMessage("Something went wrong");
        }
    };

    const fetchTasks = async () => {
        try {
            const response = await axios.get(API, config());
            setTasks(response.data);
        } catch (error) {
            handleError(error);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const addTask = async (e) => {
        e.preventDefault();

        try {
            await axios.post(
                API,
                { title, completed: false },
                config()
            );

            setTitle("");
            fetchTasks();
        } catch (error) {
            handleError(error);
        }
    };

    const toggleTask = async (task) => {
        try {
            await axios.put(
                `${API}/${task._id}`,
                { completed: !task.completed },
                config()
            );

            fetchTasks();
        } catch (error) {
            handleError(error);
        }
    };

    const deleteTask = async (id) => {
        try {
            await axios.delete(`${API}/${id}`, config());
            fetchTasks();
        } catch (error) {
            handleError(error);
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/login", { replace: true });
    };

    return (
        <div>
            <h2>To-Do Dashboard</h2>

            <button onClick={logout}>Logout</button>

            <form onSubmit={addTask}>
                <input
                    type="text"
                    placeholder="Enter task"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <button type="submit">Add Task</button>
            </form>

            <p>{message}</p>

            {tasks.map((task) => (
                <div key={task._id}>
                    <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleTask(task)}
                    />

                    {task.title}

                    <button onClick={() => deleteTask(task._id)}>
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
}

export default Dashboard;