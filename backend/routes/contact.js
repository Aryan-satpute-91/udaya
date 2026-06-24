const express   = require('express');
const router    = express.Router();
const adminAuth = require('../middleware/adminAuth');
const {
  submitContact, getContacts, markAsRead,
} = require('../controllers/contactController');

// Public — submit form
router.post('/', submitContact);

// Admin-protected — view all messages & mark as read
router.get('/',               adminAuth, getContacts);
router.patch('/:id/read',    adminAuth, markAsRead);

module.exports = router;
