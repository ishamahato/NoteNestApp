const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// 🔍 Debug: check env
console.log("MONGO_URI:", process.env.MONGO_URI);

// ✅ MongoDB Connection (UPDATED)
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => {
  console.log("❌ MongoDB Error:");
  console.log(err.message);
});

// Schema
const noteSchema = new mongoose.Schema({
  title: String,
  content: String
});

const Note = mongoose.model("Note", noteSchema);

// Routes

// ➕ Add Note
app.post("/add", async (req, res) => {
  try {
    const note = new Note(req.body);
    await note.save();
    res.send("Note Added");
  } catch (err) {
    res.status(500).send("Error adding note");
  }
});

// 📥 Get Notes
app.get("/notes", async (req, res) => {
  try {
    const notes = await Note.find();
    res.json(notes);
  } catch (err) {
    res.status(500).send("Error fetching notes");
  }
});

// ❌ Delete Note
app.delete("/delete/:id", async (req, res) => {
  try {
    await Note.findByIdAndDelete(req.params.id);
    res.send("Note Deleted");
  } catch (err) {
    res.status(500).send("Error deleting note");
  }
});

// 🚀 Server Start
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});
