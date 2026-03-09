const axios = require("axios");
const Answer = require("../models/Answer");

// --- Fetch questions from Stack Exchange with filtering ---
const getQuestions = async (req, res) => {
  try {
    // We will use a single 'filter' parameter from the front-end
    const { filter = 'active' } = req.query; // Default to 'active'

    let apiUrl = `https://api.stackexchange.com/2.3/questions?order=desc&site=stackoverflow`;
    let items; // To store the final list of questions

    // Logic to handle different filters
    switch (filter) {
      case 'newest':
        apiUrl += `&sort=creation`; // Stack Exchange uses 'creation' for newest
        break;

      case 'bountied':
        // The 'bountied' endpoint is different
        apiUrl = `https://api.stackexchange.com/2.3/questions/bountied?order=desc&site=stackoverflow`;
        break;

      case 'unanswered':
        // The 'unanswered' endpoint is the most reliable way to get unanswered questions
        apiUrl = `https://api.stackexchange.com/2.3/questions/unanswered?order=desc&site=stackoverflow`;
        break;
        
      case 'active':
      default:
        apiUrl += `&sort=activity`; // Default sort
        break;
    }

    const response = await axios.get(apiUrl);
    items = response.data.items || [];

    res.json({ items });
  } catch (error) {
    console.error("Error fetching from Stack Exchange:", error.message);
    res.status(500).json({ message: "Failed to fetch questions from Stack Exchange" });
  }
};

// --- Create Answer in your own DB (This function is fine, no changes needed) ---
const createAnswer = async (req, res) => {
  // ... your existing createAnswer code
};

module.exports = { getQuestions, createAnswer };