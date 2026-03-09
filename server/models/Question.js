const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  body: { type: String, required: true },
  tags: [String],
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Links to the logged-in user
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Question", questionSchema);