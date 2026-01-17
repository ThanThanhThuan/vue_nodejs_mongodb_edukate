const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
    title: { type: String, required: true },
    image: { type: String, required: true },
    instructor: { type: String, default: "John Doe" },
    rating: { type: Number, default: 4.5 },
    students: { type: Number, default: 0 },
    price: { type: Number, default: 99 }
});

module.exports = mongoose.model('Course', CourseSchema);