const mongoose = require('mongoose');

const asanaSchema = new mongoose.Schema({
    asanaId: { type: String, required: true, unique: true },
    dayNumber: { type: Number, required: true, unique: true },
    name: { type: String, required: true },
    imageUrl: { type: String },
    category: { type: String, required: true },
    difficulty: { type: String, default: 'Beginner' },
    instructions: [{ type: String }],
    durationPerStep: { type: Number, default: 5 }, // seconds
    holdDuration: { type: Number, default: 30 }, // seconds
    benefits: [{ type: String }],
    explanation: { type: String } // Detailed explanation for "Explain" command
}, { timestamps: true });

module.exports = mongoose.model('Asana', asanaSchema);
