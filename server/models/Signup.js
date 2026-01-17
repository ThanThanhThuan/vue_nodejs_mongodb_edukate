const mongoose = require('mongoose');

const SignupSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    courseId: { type: String, required: true }, // Store ID or Title
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Signup', SignupSchema);