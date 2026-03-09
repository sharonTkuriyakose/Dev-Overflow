const express = require('express');
const router = express.Router();
const { createFeedback } = require('../controllers/feedbackController');

// This route does not need to be protected.
// Anyone should be able to submit feedback.
router.post('/', createFeedback);

module.exports = router;