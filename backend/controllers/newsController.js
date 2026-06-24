const News = require('../models/News');

// @desc  Get all published news (paginated)
// @route GET /api/news
// @access Public
const getNews = async (req, res, next) => {
  try {
    const page     = parseInt(req.query.page)     || 1;
    const limit    = parseInt(req.query.limit)    || 9;
    const category = req.query.category           || null;
    const skip     = (page - 1) * limit;

    const filter = { isPublished: true };
    if (category) filter.category = category;

    const [news, total] = await Promise.all([
      News.find(filter)
        .sort({ publishedAt: -1 })
        .skip(skip)
        .limit(limit)
        .select('-content -__v'),
      News.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: news,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    next(err);
  }
};

// @desc  Get single news article
// @route GET /api/news/:id
// @access Public
const getNewsById = async (req, res, next) => {
  try {
    const article = await News.findById(req.params.id);
    if (!article || !article.isPublished) {
      return res.status(404).json({ success: false, message: 'Article not found' });
    }
    res.json({ success: true, data: article });
  } catch (err) {
    next(err);
  }
};

// @desc  Create news article (admin)
// @route POST /api/news
// @access Admin
const createNews = async (req, res, next) => {
  try {
    const article = await News.create(req.body);
    res.status(201).json({ success: true, data: article });
  } catch (err) {
    next(err);
  }
};

// @desc  Update news article (admin)
// @route PUT /api/news/:id
// @access Admin
const updateNews = async (req, res, next) => {
  try {
    const article = await News.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!article) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: article });
  } catch (err) {
    next(err);
  }
};

// @desc  Delete news article (admin)
// @route DELETE /api/news/:id
// @access Admin
const deleteNews = async (req, res, next) => {
  try {
    const article = await News.findByIdAndDelete(req.params.id);
    if (!article) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, message: 'Article deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getNews, getNewsById, createNews, updateNews, deleteNews };
