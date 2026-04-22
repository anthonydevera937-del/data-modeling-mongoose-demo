require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const User = require('./models/User');
const Task = require('./models/Task');

const app = express();
app.use(express.json());

// Subtask 2.1: MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected"))
    .catch(err => console.log("❌ Connection Error:", err));

// Subtask 4.1: Create User & Task
app.post('/setup-data', async (req, res) => {
    try {
        const newUser = await User.create({
            name: "Juan Dela Cruz",
            email: "juan@example.com"
        });

        const newTask = await Task.create({
            title: "Learn Data Modeling",
            description: "Study Mongoose references and population",
            userId: newUser._id
        });

        res.status(201).json({ user: newUser, task: newTask });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Subtask 4.2 & 4.3: Fetch Data with Populate
app.get('/tasks', async (req, res) => {
    try {
        // Ang .populate('userId') ay kukunin ang full info ng User sa loob ng Task
        const tasks = await Task.find().populate('userId');
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));