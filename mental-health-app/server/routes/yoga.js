const express = require('express');
const router = express.Router();
const { getTodayAsana, completeAsana, getYogaHistory, getAllAsanas, getYogaStats } = require('../controllers/yogaController');
const { protect } = require('../middleware/auth');

router.get('/today', protect, getTodayAsana);
router.get('/30days', protect, getAllAsanas);
router.post('/complete', protect, completeAsana);
router.get('/stats', protect, getYogaStats);
router.get('/history', protect, getYogaHistory);

module.exports = router;
