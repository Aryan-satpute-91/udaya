const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    imageUrl: {
      type: String,
      required: [true, 'Image URL is required'],
    },
    category: {
      type: String,
      enum: ['उत्सव', 'कृषि', 'विकास', 'शिक्षा', 'अन्य'],
      default: 'अन्य',
    },
    caption: {
      type: String,
      default: '',
    },
    isVisible: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

gallerySchema.index({ category: 1 });

module.exports = mongoose.model('Gallery', gallerySchema);
