const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());

const PORT = 3000;
const API_KEY = "my-secret-api-key-123";
const TASK_FILE = path.join(__dirname, "tasks.json");

/* ------------------ Utility functions ------------------ */

function loadTasks() {
  if (!fs.existsSync(TASK_FILE)) return [];
  return JSON.parse(fs.readFileSync(TASK_FILE, "utf-8"));
}

function saveTasks(tasks) {
  fs.writeFileSync(TASK_FILE, JSON.stringify(tasks, null, 2));
}

/* ------------------ API KEY Middleware ------------------ */

function authenticate(req, res, next) {
  const apiKey = req.headers["x-api-key"];

  if (apiKey !== API_KEY) {
    return res.status(401).json({ message: "Unauthorized: Invalid API Key" });
  }

  next();
}

/* ------------------ Routes ------------------ */

// Add task
app.post("/tasks", authenticate, (req, res) => {
  const tasks = loadTasks();
  const { description } = req.body;

  const task = {
    id: tasks.length + 1,
    description,
    status: "todo",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  tasks.push(task);
  saveTasks(tasks);

  res.status(201).json(task);
});

// List tasks
app.get("/tasks", authenticate, (req, res) => {
  const { status } = req.query;
  let tasks = loadTasks();

  if (status) {
    tasks = tasks.filter(t => t.status === status);
  }

  res.json(tasks);
});

// Update task
app.put("/tasks/:id", authenticate, (req, res) => {
  const tasks = loadTasks();
  const task = tasks.find(t => t.id === parseInt(req.params.id));

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  task.description = req.body.description;
  task.updatedAt = new Date().toISOString();

  saveTasks(tasks);
  res.json(task);
});

// Update status
app.patch("/tasks/:id/status", authenticate, (req, res) => {
  const tasks = loadTasks();
  const task = tasks.find(t => t.id === parseInt(req.params.id));

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  task.status = req.body.status;
  task.updatedAt = new Date().toISOString();

  saveTasks(tasks);
  res.json(task);
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 API running on http://localhost:${PORT}`);
});
