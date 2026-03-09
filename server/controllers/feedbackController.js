const Feedback = require('../models/Feedback');

const createFeedback = async (req, res) => {
  try {
    const { message } = req.body;

    // 1. Validate that a message was actually sent
    if (!message) {
      return res.status(400).json({ message: 'Feedback message cannot be empty' });
    }

    // 2. Determine the author ID if a user is logged in (from an optional middleware)
    // If no user is logged in, req.user will be undefined, and author will be null.
    const authorId = req.user ? req.user._id : null;

    const feedback = new Feedback({
      message,
      author: authorId,
    });

    // 3. Save the feedback to the database
    await feedback.save();

    // 4. Send a success response
    res.status(201).json({ message: "Thank you for your feedback!" });

  } catch (error) {
    // 5. Catch any errors and send a server error response
    console.error(error); // Log the error for debugging
    res.status(500).json({ message: 'Server error while submitting feedback' });
  }
};

module.exports = { createFeedback };