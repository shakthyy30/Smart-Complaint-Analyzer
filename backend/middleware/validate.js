const { body, validationResult } = require('express-validator');

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ success: false, errors: errors.array().map((e) => e.msg) });
  next();
};

const validateComplaint = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
  body('email').optional({ nullable: true, checkFalsy: true }).isEmail().withMessage('Invalid email'),
  body('complaintText')
    .trim()
    .notEmpty()
    .withMessage('Complaint text is required')
    .isLength({ min: 10, max: 2000 })
    .withMessage('Complaint must be 10–2000 characters'),
  handleValidation,
];

const validateStatus = [
  body('status')
    .isIn(['Pending', 'In Progress', 'Resolved'])
    .withMessage('Status must be Pending, In Progress, or Resolved'),
  handleValidation,
];

module.exports = { validateComplaint, validateStatus };
