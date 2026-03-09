const mongoose = require('mongoose');

// Define the schema for the feedback
const feedbackSchema = new mongoose.Schema({
  message: {
    type: String,
    required: true, // The message is mandatory
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Links to a User, but is not required
  },
}, {
  timestamps: true, // Automatically add createdAt and updatedAt fields
});

// Create and export the model so other files can use it
module.exports = mongoose.model('Feedback', feedbackSchema);