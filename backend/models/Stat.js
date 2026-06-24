const mongoose = require('mongoose');

const statSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    label: {
      type: String,
      required: true,
    },
    value: {
      type: Number,
      required: true,
    },
    unit: {
      type: String,
      default: '',
    },
    trend: {
      type: String,
      default: '',
    },
    icon: {
      type: String,
      default: 'bar-chart',
    },
    color: {
      type: String,
      default: '#0C6124',
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Stat', statSchema);
