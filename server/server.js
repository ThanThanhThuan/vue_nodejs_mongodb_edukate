const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Course = require('./models/Course');
const Signup = require('./models/Signup');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());
//useNewUrlParser: true,
//useUnifiedTopology: true//
// Connect to MongoDB (Ensure Mongo is running)
mongoose.connect('mongodb://localhost:27017/edukate_db', {

}).then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// --- ROUTES ---

// 1. Seeder Route (Run this once to populate DB)
app.get('/api/seed', async (req, res) => {
    const dummyData = [
        { title: "Web Design & Development for Beginners", image: "img/courses-1.jpg", students: 250 },
        { title: "Python Data Science Bootcamp", image: "img/courses-2.jpg", students: 120 },
        { title: "Digital Marketing Mastery", image: "img/courses-3.jpg", students: 500 },
        { title: "UI/UX Design Fundamentals", image: "img/courses-4.jpg", students: 300 },
        { title: "Machine Learning A-Z", image: "img/courses-5.jpg", students: 100 },
        { title: "Search Engine Optimization", image: "img/courses-6.jpg", students: 450 },
    ];
    await Course.deleteMany({});
    await Course.insertMany(dummyData);
    res.json({ message: "Database seeded successfully" });
});

// 2. Search Route
app.get('/api/courses', async (req, res) => {
    try {
        const keyword = req.query.keyword;
        let query = {};

        if (keyword) {
            // Case-insensitive regex search on the Title
            query = { title: { $regex: keyword, $options: 'i' } };
        }

        const courses = await Course.find(query);
        res.json(courses);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 3. Get Single Course Route
app.get('/api/courses/:id', async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) return res.status(404).json({ message: "Course not found" });
        res.json(course);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 4. Sign Up POST Route
app.post('/api/signup', async (req, res) => {
    try {
        const { name, email, courseId } = req.body;

        // Basic validation
        if (!name || !email || !courseId) {
            return res.status(400).json({ message: "Please fill in all fields" });
        }

        const newSignup = new Signup({
            name,
            email,
            courseId
        });

        await newSignup.save();
        res.status(201).json({ message: "Signed up successfully!" });
    } catch (err) {
        res.status(500).json({ message: "Server error: " + err.message });
    }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));