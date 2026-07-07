const express = require('express');
const router = express.Router();
const { asyncHandler } = require('../middleware/errorHandler');
const { login, setup } = require('../controllers/authController');

router.post('/login', asyncHandler(login));
router.post('/setup', asyncHandler(setup));

module.exports = router;
