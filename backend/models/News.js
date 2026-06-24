const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    excerpt: {
      type: String,
      required: [true, 'Excerpt is required'],
      trim: true,
      maxlength: [500, 'Excerpt cannot exceed 500 characters'],
    },
    content: {
      type: String,
      required: [true, 'Content is required'],
    },
    category: {
      type: String,
      enum: ['विकास', 'शिक्षा', 'कृषि', 'स्वास्थ्य', 'सामान्य'],
      default: 'सामान्य',
    },
    imageUrl: {
      type: String,
      default: '',
    },
    author: {
      type: String,
      default: 'ग्राम पंचायत',
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
    publishedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Index for faster queries
newsSchema.index({ category: 1, publishedAt: -1 });
newsSchema.index({ isPublished: 1 });

module.exports = mongoose.model('News', newsSchema);
