const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Link to login credentials
    name: { type: String, required: true },
    rollNumber: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    course: { type: String },
    year: { type: Number },
    room: { type: mongoose.Schema.Types.ObjectId, ref: 'Room', default: null }
});

module.exports = mongoose.model('Student', studentSchema);