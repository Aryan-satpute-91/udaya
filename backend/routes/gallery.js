const express   = require('express');
const router    = express.Router();
const adminAuth = require('../middleware/adminAuth');
const {
  getGallery, addGalleryImage, deleteGalleryImage,
} = require('../controllers/galleryController');

// Public
router.get('/', getGallery);

// Admin-protected
router.post('/',       adminAuth, addGalleryImage);
router.delete('/:id', adminAuth, deleteGalleryImage);

module.exports = router;
