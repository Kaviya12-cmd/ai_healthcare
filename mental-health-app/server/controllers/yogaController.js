const Asana = require('../models/Asana');
const YogaProgress = require('../models/YogaProgress');

// @desc    Get today's asana for the user
// @route   GET /api/yoga/today
// @access  Private
const getTodayAsana = async (req, res) => {
    try {
        let progress = await YogaProgress.findOne({ userId: req.user._id });
        if (!progress) {
            progress = await YogaProgress.create({ userId: req.user._id });
        }

        const allAsanas = await Asana.find({}).sort({ asanaId: 1 });
        if (allAsanas.length === 0) {
            return res.status(404).json({ message: 'No asanas found in database' });
        }

        // Logic for "Daily Yoga Logic"
        // Show only one yoga asana per day.
        // Do not repeat the same asana on the next day.
        // After all asanas are completed, restart the cycle.

        let todayAsana;
        const lastCompleted = progress.completedAsanas;

        // If all completed, reset the cycle
        if (lastCompleted.length >= allAsanas.length) {
            progress.completedAsanas = [];
            await progress.save();
        }

        // Find the next asana that hasn't been completed in the current cycle
        todayAsana = allAsanas.find(a => !progress.completedAsanas.includes(a.asanaId));

        if (!todayAsana) {
            todayAsana = allAsanas[0]; // Fallback
        }

        res.json({
            asana: todayAsana,
            streak: progress.streak,
            totalCompleted: progress.history.filter(h => h.completed).length,
            isCompletedToday: progress.lastCompletionDate ?
                new Date(progress.lastCompletionDate).toDateString() === new Date().toDateString() : false
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Update completion of asana and streak
// @route   POST /api/yoga/complete
// @access  Private
const completeAsana = async (req, res) => {
    const { asanaId } = req.body;
    try {
        let progress = await YogaProgress.findOne({ userId: req.user._id });
        const now = new Date();
        const today = now.toDateString();

        // Check if already completed today
        if (progress.lastCompletionDate && new Date(progress.lastCompletionDate).toDateString() === today) {
            return res.status(400).json({ message: 'Already completed today' });
        }

        // Streak logic
        // Increase streak only if user completes full interactive session (this endpoint is called after completion)
        // Reset streak if a day is missed
        let newStreak = progress.streak;
        if (progress.lastCompletionDate) {
            const lastDate = new Date(progress.lastCompletionDate);
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);

            if (lastDate.toDateString() === yesterday.toDateString()) {
                newStreak += 1;
            } else if (lastDate.toDateString() !== today) {
                newStreak = 1; // Missed a day, but completed today, so start at 1
            }
        } else {
            newStreak = 1;
        }

        progress.streak = newStreak;
        progress.lastCompletionDate = now;
        if (!progress.completedAsanas.includes(asanaId)) {
            progress.completedAsanas.push(asanaId);
        }
        progress.history.push({
            asanaId,
            date: now,
            completed: true
        });

        await progress.save();
        res.json({ message: 'Progress updated', streak: progress.streak });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get user's yoga history
// @route   GET /api/yoga/history
// @access  Private
const getYogaHistory = async (req, res) => {
    try {
        const progress = await YogaProgress.findOne({ userId: req.user._id });
        res.json(progress ? progress.history : []);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

const getAllAsanas = async (req, res) => {
    try {
        const asanas = await Asana.find().sort({ dayNumber: 1 });
        const progress = await YogaProgress.findOne({ userId: req.user._id });

        const data = asanas.map(asana => {
            const isCompleted = progress?.completedAsanas.includes(asana.asanaId) || false;
            return {
                ...asana.toObject(),
                isCompleted,
                isLocked: false // All days are now unlocked
            };
        });

        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getYogaStats = async (req, res) => {
    try {
        const progress = await YogaProgress.findOne({ userId: req.user._id });
        if (!progress) return res.json({ streak: 0, totalCompleted: 0, badges: [] });

        const badges = [];
        if (progress.completedAsanas.length >= 7) badges.push({ id: '7day', name: '7 Day Warrior' });
        if (progress.completedAsanas.length >= 15) badges.push({ id: '15day', name: '15 Day Yogi' });
        if (progress.completedAsanas.length >= 30) badges.push({ id: '30day', name: 'Yoga Master' });

        res.json({
            streak: progress.streak,
            totalCompleted: progress.completedAsanas.length,
            badges,
            history: progress.history.slice(-10)
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getTodayAsana,
    completeAsana,
    getYogaHistory,
    getAllAsanas,
    getYogaStats
};
