const mongoose = require('mongoose');

const yogaProgressSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    streak: { type: Number, default: 0 },
    lastCompletionDate: { type: Date },
    completedAsanas: [{ type: String }], // Array of asanaId
    history: [{
        asanaId: String,
        date: { type: Date, default: Date.now },
        completed: Boolean
    }]
}, { timestamps: true });

module.exports = mongoose.model('YogaProgress', yogaProgressSchema);
