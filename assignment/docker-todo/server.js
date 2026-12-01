const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, "data");
const DATA_FILE = path.join(DATA_DIR, "todos.json");

fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, "[]");

const load = () => { try { return JSON.parse(fs.readFileSync(DATA_FILE, "utf8")); } catch { return []; } };
const save = (todos) => fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2));

const app = express();
app.use(cors({ origin: ["https://raunak773.github.io"], methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"], allowedHeaders: ["Content-Type"] }));
app.use(express.json());
app.get("/api/health", (req, res) => res.json({ status: "ok", service: "docker-todo-api" }));
app.use(express.static(path.join(__dirname, "public")));

// READ all
app.get("/api/todos", (req, res) => res.json(load()));

// CREATE
app.post("/api/todos", (req, res) => {
  const title = (req.body.title || "").trim();
  if (!title) return res.status(400).json({ error: "Title is required" });
  const todos = load();
  const todo = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), title, done: false, createdAt: new Date().toISOString() };
  todos.push(todo);
  save(todos);
  console.log("Created:", todo.title);
  res.status(201).json(todo);
});

// UPDATE (edit title and/or mark complete)
app.put("/api/todos/:id", (req, res) => {
  const todos = load();
  const todo = todos.find(t => t.id === req.params.id);
  if (!todo) return res.status(404).json({ error: "Not found" });
  if (typeof req.body.title === "string" && req.body.title.trim()) todo.title = req.body.title.trim();
  if (typeof req.body.done === "boolean") todo.done = req.body.done;
  save(todos);
  console.log("Updated:", todo.title);
  res.json(todo);
});

// DELETE
app.delete("/api/todos/:id", (req, res) => {
  const todos = load();
  const left = todos.filter(t => t.id !== req.params.id);
  if (left.length === todos.length) return res.status(404).json({ error: "Not found" });
  save(left);
  console.log("Deleted:", req.params.id);
  res.status(204).end();
});

// Listen on 0.0.0.0 so the app is reachable from outside the container
app.listen(PORT, "0.0.0.0", () => console.log(`Todo app running on 0.0.0.0:${PORT}, data in ${DATA_FILE}`));
