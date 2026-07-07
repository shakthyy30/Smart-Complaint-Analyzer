const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
      default: null,
    },
    complaintText: {
      type: String,
      required: [true, 'Complaint text is required'],
      trim: true,
      minlength: [10, 'Complaint must be at least 10 characters'],
      maxlength: [2000, 'Complaint cannot exceed 2000 characters'],
    },
    category: {
      type: String,
      enum: ['Technical Issues', 'Canteen/Food Issues', 'Infrastructure Issues', 'General Complaints'],
      default: 'General Complaints',
    },
    priority: {
      type: String,
      enum: ['High', 'Medium', 'Low'],
      default: 'Medium',
    },
    status: {
      type: String,
      enum: ['Pending', 'In Progress', 'Resolved'],
      default: 'Pending',
    },
    sentiment: {
      type: String,
      enum: ['Positive', 'Neutral', 'Negative'],
      default: 'Neutral',
    },
    keywords: [{ type: String }],
  },
  { timestamps: true }
);

// Indexes for efficient querying
complaintSchema.index({ category: 1 });
complaintSchema.index({ priority: 1 });
complaintSchema.index({ status: 1 });
complaintSchema.index({ createdAt: -1 });
complaintSchema.index({ name: 'text', complaintText: 'text' });

module.exports = mongoose.model('Complaint', complaintSchema);
