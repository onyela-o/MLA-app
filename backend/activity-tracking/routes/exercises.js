const express = require("express");
const router = express.Router();
const Exercise = require("../models/exercise.model");

// GET: Retrieve all exercises
router.get("/", async (req, res) => {
  try {
    const exercises = await Exercise.find();
    res.json(exercises);
  } catch (error) {
    res.status(400).json({ error: "Error: " + error.message });
  }
});

// Test endpoint
router.get("/test", (req, res) => {
  res.json({ message: "Exercise tracking API is working!" });
});

// POST: Add a new exercise
router.post("/add", async (req, res) => {
  const { username, exerciseType, duration, date } = req.body;

  if (
    typeof username !== "string" ||
    username.trim() === "" ||
    typeof exerciseType !== "string" ||
    exerciseType.trim() === "" ||
    duration === undefined ||
    duration === null ||
    isNaN(duration) ||
    Number(duration) <= 0 ||
    !date ||
    isNaN(new Date(date).getTime())
  ) {
    return res.status(400).json({ error: "Missing or invalid required fields" });
  }

  try {
    const newExercise = new Exercise({
      username,
      exerciseType,
      description: req.body.description,
      duration: Number(duration),
      date: new Date(date),
    });

    await newExercise.save();
    return res.json({ message: "Exercise added!" });
  } catch (error) {
    return res.status(400).json({ error: "Error: " + error.message });
  }
});

// GET: Retrieve an exercise by ID
router.get("/:id", async (req, res) => {
  try {
    const exercise = await Exercise.findById(req.params.id);
    if (!exercise) {
      res.status(404).json({ error: "Exercise not found" });
      return;
    }
    res.json(exercise);
  } catch (error) {
    res.status(400).json({ error: "Error: " + error.message });
  }
});

// DELETE: Delete an exercise by ID
router.delete("/:id", async (req, res) => {
  try {
    const deletedExercise = await Exercise.findByIdAndDelete(req.params.id);
    if (!deletedExercise) {
      res.status(404).json({ error: "Exercise not found" });
      return;
    }
    res.json({ message: "Exercise deleted." });
  } catch (error) {
    res.status(400).json({ error: "Error: " + error.message });
  }
});

// PUT: Update an exercise by ID
router.put("/update/:id", async (req, res) => {
  try {
    const { username, exerciseType, description, duration, date } = req.body;

    if (
      typeof username !== "string" ||
      username.trim() === "" ||
      typeof exerciseType !== "string" ||
      exerciseType.trim() === "" ||
      typeof description !== "string" ||
      description.trim() === "" ||
      duration === undefined ||
      duration === null ||
      isNaN(duration) ||
      Number(duration) <= 0 ||
      !date ||
      isNaN(new Date(date).getTime())
    ) {
      return res.status(400).json({ error: "Missing or invalid required fields" });
    }

    const exercise = await Exercise.findById(req.params.id);
    if (!exercise) {
      return res.status(404).json({ error: "Exercise not found" });
    }

    exercise.username = username;
    exercise.exerciseType = exerciseType;
    exercise.description = description;
    exercise.duration = Number(duration);
    exercise.date = new Date(date);

    await exercise.save();

    res.json({ message: "Exercise updated!", exercise });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "An error occurred while updating the exercise" });
  }
});

const fitbitRouter = require("./fitbit");
router.use("/fitbit", fitbitRouter);

module.exports = router;
