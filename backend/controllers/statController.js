const Stat = require('../models/Stat');

// @desc  Get all village stats
// @route GET /api/stats
// @access Public
const getStats = async (req, res, next) => {
  try {
    const stats = await Stat.find().sort({ order: 1 });
    res.json({ success: true, data: stats });
  } catch (err) {
    next(err);
  }
};

// @desc  Update a stat (admin)
// @route PUT /api/stats/:key
// @access Admin
const updateStat = async (req, res, next) => {
  try {
    const stat = await Stat.findOneAndUpdate(
      { key: req.params.key },
      req.body,
      { new: true, upsert: true, runValidators: true }
    );
    res.json({ success: true, data: stat });
  } catch (err) {
    next(err);
  }
};

module.exports = { getStats, updateStat };
