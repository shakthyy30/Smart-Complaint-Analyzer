const Complaint = require('../models/Complaint');
const { analyzeComplaint } = require('../services/nlpEngine');

// POST /api/complaints
const submitComplaint = async (req, res) => {
  const { name, email, complaintText } = req.body;
  const analysis = analyzeComplaint(complaintText);
  const complaint = await Complaint.create({ name, email: email || null, complaintText, ...analysis });
  res.status(201).json({ success: true, data: complaint });
};

// GET /api/complaints
const getComplaints = async (req, res) => {
  const { category, priority, status, search, sort = 'latest', page = 1, limit = 10 } = req.query;

  const filter = {};
  if (category) filter.category = category;
  if (priority) filter.priority = priority;
  if (status) filter.status = status;
  if (search) filter.$text = { $search: search };

  const sortOptions = {
    latest: { createdAt: -1 },
    oldest: { createdAt: 1 },
    priority: { priority: 1, createdAt: -1 },
  };

  const skip = (Number(page) - 1) * Number(limit);
  const [complaints, total] = await Promise.all([
    Complaint.find(filter).sort(sortOptions[sort] || sortOptions.latest).skip(skip).limit(Number(limit)),
    Complaint.countDocuments(filter),
  ]);

  res.json({
    success: true,
    data: complaints,
    pagination: { total, page: Number(page), pages: Math.ceil(total / Number(limit)) },
  });
};

// GET /api/complaints/:id
const getComplaintById = async (req, res) => {
  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) return res.status(404).json({ success: false, message: 'Complaint not found' });
  res.json({ success: true, data: complaint });
};

// PATCH /api/complaints/:id/status
const updateStatus = async (req, res) => {
  const { status } = req.body;
  const complaint = await Complaint.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true, runValidators: true }
  );
  if (!complaint) return res.status(404).json({ success: false, message: 'Complaint not found' });
  res.json({ success: true, data: complaint });
};

// GET /api/complaints/analytics
const getAnalytics = async (req, res) => {
  const [byCategory, byPriority, byStatus, bySentiment, total] = await Promise.all([
    Complaint.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }]),
    Complaint.aggregate([{ $group: { _id: '$priority', count: { $sum: 1 } } }]),
    Complaint.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    Complaint.aggregate([{ $group: { _id: '$sentiment', count: { $sum: 1 } } }]),
    Complaint.countDocuments(),
  ]);

  res.json({
    success: true,
    data: { total, byCategory, byPriority, byStatus, bySentiment },
  });
};

module.exports = { submitComplaint, getComplaints, getComplaintById, updateStatus, getAnalytics };
