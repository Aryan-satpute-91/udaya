const express   = require('express');
const router    = express.Router();
const adminAuth = require('../middleware/adminAuth');
const { getStats, updateStat } = require('../controllers/statController');

// Public
router.get('/', getStats);

// Admin-protected
router.put('/:key', adminAuth, updateStat);

module.exports = router;
