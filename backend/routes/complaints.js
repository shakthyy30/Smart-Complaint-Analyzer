const express = require('express');
const router = express.Router();
const { asyncHandler } = require('../middleware/errorHandler');
const { protect } = require('../middleware/auth');
const { validateComplaint, validateStatus } = require('../middleware/validate');
const {
  submitComplaint,
  getComplaints,
  getComplaintById,
  updateStatus,
  getAnalytics,
} = require('../controllers/complaintController');

router.get('/analytics', asyncHandler(getAnalytics));
router.post('/', validateComplaint, asyncHandler(submitComplaint));
router.get('/', asyncHandler(getComplaints));
router.get('/:id', asyncHandler(getComplaintById));
router.patch('/:id/status', protect, validateStatus, asyncHandler(updateStatus));

module.exports = router;
