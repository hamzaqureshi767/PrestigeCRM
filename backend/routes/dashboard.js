const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const { authenticate } = require('../middleware/auth');

// All dashboard routes are protected
router.use(authenticate);

// Dashboard endpoints
router.get('/overview', dashboardController.getOverview);
router.get('/funnel', dashboardController.getFunnelData);
router.get('/activity', dashboardController.getRecentActivity);
router.get('/tasks', dashboardController.getTasksDue);
router.get('/leaderboard', dashboardController.getLeaderboard);

module.exports = router;
