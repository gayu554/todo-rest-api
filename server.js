const dns = require("dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Todo = require("./models/Todo");
const authRoutes = require("./routes/auth");
const auth = require("./middleware/auth");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");
    })
    .catch((error) => {
        console.log("Connection Error:", error.message);
    });

// Root Route
app.get("/", (req, res) => {
    res.send("My To-Do API is working!");
});

// Authentication Routes
app.use("/api/auth", authRoutes);

// Get Logged-in User's Todos
app.get("/api/todos", auth, async (req, res) => {
    try {
        const todos = await Todo.find({ user: req.user });
        res.json(todos);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create Todo
app.post("/api/todos", auth, async (req, res) => {
    try {
        const todo = await Todo.create({
            title: req.body.title,
            user: req.user
        });

        res.status(201).json(todo);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update Logged-in User's Todo
app.put("/api/todos/:id", auth, async (req, res) => {
    try {
        const updates = {};

        if (req.body.title !== undefined) {
            updates.title = req.body.title;
        }

        if (req.body.completed !== undefined) {
            updates.completed = req.body.completed;
        }

        const todo = await Todo.findOneAndUpdate(
            { _id: req.params.id, user: req.user },
            updates,
            { new: true, runValidators: true }
        );

        if (!todo) {
            return res.status(404).json({ message: "Todo not found" });
        }

        res.json(todo);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete Logged-in User's Todo
app.delete("/api/todos/:id", auth, async (req, res) => {
    try {
        const todo = await Todo.findOneAndDelete({
            _id: req.params.id,
            user: req.user
        });

        if (!todo) {
            return res.status(404).json({ message: "Todo not found" });
        }

        res.json({ message: "Todo deleted successfully" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Start Server
app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});