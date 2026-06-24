const express = require('express');
const router  = express.Router();
const adminAuth = require('../middleware/adminAuth');
const {
  getNews, getNewsById, createNews, updateNews, deleteNews,
} = require('../controllers/newsController');

// Public routes
router.get('/',    getNews);
router.get('/:id', getNewsById);

// Admin-protected routes
router.post('/',       adminAuth, createNews);
router.put('/:id',    adminAuth, updateNews);
router.delete('/:id', adminAuth, deleteNews);

module.exports = router;
