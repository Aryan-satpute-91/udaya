const Contact = require('../models/Contact');

// @desc  Submit contact form
// @route POST /api/contact
// @access Public
const submitContact = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'सभी फ़ील्ड आवश्यक हैं। (All fields are required.)',
      });
    }

    const submission = await Contact.create({ name, email, subject, message });

    res.status(201).json({
      success: true,
      message: 'आपका संदेश सफलतापूर्वक भेजा गया। (Message sent successfully.)',
      data: { id: submission._id },
    });
  } catch (err) {
    next(err);
  }
};

// @desc  Get all contact submissions (admin)
// @route GET /api/contact
// @access Admin
const getContacts = async (req, res, next) => {
  try {
    const page  = parseInt(req.query.page)  || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip  = (page - 1) * limit;

    const [contacts, total] = await Promise.all([
      Contact.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
      Contact.countDocuments(),
    ]);

    res.json({
      success: true,
      data: contacts,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    next(err);
  }
};

// @desc  Mark message as read (admin)
// @route PATCH /api/contact/:id/read
// @access Admin
const markAsRead = async (req, res, next) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { isRead: true },
      { new: true }
    );
    if (!contact) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: contact });
  } catch (err) {
    next(err);
  }
};

module.exports = { submitContact, getContacts, markAsRead };
