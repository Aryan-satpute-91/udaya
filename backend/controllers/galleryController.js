const Gallery = require('../models/Gallery');

// @desc  Get all visible gallery images
// @route GET /api/gallery
// @access Public
const getGallery = async (req, res, next) => {
  try {
    const category = req.query.category || null;
    const filter = { isVisible: true };
    if (category && category !== 'all') filter.category = category;

    const images = await Gallery.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, data: images });
  } catch (err) {
    next(err);
  }
};

// @desc  Add gallery image (admin)
// @route POST /api/gallery
// @access Admin
const addGalleryImage = async (req, res, next) => {
  try {
    const image = await Gallery.create(req.body);
    res.status(201).json({ success: true, data: image });
  } catch (err) {
    next(err);
  }
};

// @desc  Delete gallery image (admin)
// @route DELETE /api/gallery/:id
// @access Admin
const deleteGalleryImage = async (req, res, next) => {
  try {
    const image = await Gallery.findByIdAndDelete(req.params.id);
    if (!image) return res.status(404).json({ success: false, message: 'Image not found' });
    res.json({ success: true, message: 'Image deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getGallery, addGalleryImage, deleteGalleryImage };
