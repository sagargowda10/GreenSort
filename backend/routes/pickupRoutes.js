// backend/routes/pickupRoutes.js
const express = require('express');
const router = express.Router();
const { createPickup, getMyImpact, getAllPickups, updatePickupStatus } = require('../controllers/pickupController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

router.post('/', protect, createPickup);
router.get('/impact', protect, getMyImpact);
router.get('/all', protect, admin, getAllPickups);
router.put('/:id/status', protect, admin, updatePickupStatus);

module.exports = router;