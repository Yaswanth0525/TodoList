const express = require("express");
const router = express.Router();
const Task = require("../models/Task");
const authMiddleware = require("../middlewares/authMiddleware");
router.get("/", authMiddleware, async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id }); 
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

router.post("/add", authMiddleware, async (req, res) => {
  try {
    const { title } = req.body;
    if (!title) return res.status(400).json({ message: "Title is required" });

    const newTask = new Task({
      user: req.user.id, 
      title,
    });

    const savedTask = await newTask.save();
    res.json(savedTask);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

router.put("/update/:id", authMiddleware, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) return res.status(404).json({ message: "Task not found" });
    if (task.user.toString() !== req.user.id) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    // const { title } = req.body;
    // task.title = title;
    task.completed = !task.completed; // Toggle completed status
    await task.save();
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

router.delete("/remove/:id", authMiddleware, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    if (task.user.toString() !== req.user.id) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    await task.deleteOne();
    res.json({ message: "Task deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;
