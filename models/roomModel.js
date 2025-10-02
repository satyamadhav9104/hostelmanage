const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
    roomNumber: { type: String, required: true, unique: true },
    type: { type: String, enum: ['single', 'double', 'triple'], required: true },
    capacity: { type: Number, required: true },
    occupants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Student' }]
}, {
    // Virtual property to calculate available beds
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

roomSchema.virtual('isFull').get(function() {
    return this.occupants.length >= this.capacity;
});

module.exports = mongoose.model('Room', roomSchema);