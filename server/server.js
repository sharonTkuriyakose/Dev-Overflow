const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const axios = require("axios");

// Import Controllers, Middleware, and Models
const authController = require("./controllers/authController");
const auth = require("./middleware/auth"); 
const Question = require("./models/Question");

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// --- MIDDLEWARE ---
app.use(cors()); 
app.use(express.json());

// --- AUTHENTICATION ROUTES ---
app.post("/api/auth/register", authController.register);
app.post("/api/auth/login", authController.login);
app.get("/api/auth/me", auth, authController.getMe);
app.put("/api/auth/update", auth, authController.updateProfile);

// --- QUESTIONS ROUTES ---

// GET: Fetches list of questions with "Appropriate" search logic
app.get("/api/questions", async (req, res) => {
  try {
    const { tag, search } = req.query;
    let mongoQuery = {};

    // 1. Search Logic: Scan title and tags for the search term
    if (search) {
      mongoQuery.$or = [
        { title: { $regex: search, $options: "i" } }, // Case-insensitive title search
        { tags: { $regex: search, $options: "i" } }   // Case-insensitive tag search
      ];
    }

    // 2. Filter by tag if selected
    if (tag) {
      mongoQuery.tags = tag;
    }

    // Fetch local questions and populate author details
    const localQuestions = await Question.find(mongoQuery)
      .populate("author", "username")
      .sort({ createdAt: -1 });

    // 3. Normalize: Transform data to match frontend expectations
    const localItems = localQuestions.map(q => ({
      _id: q._id,
      title: q.title,
      body: q.body,
      tags: q.tags,
      owner: { display_name: q.author?.username || "Community Member" },
      score: 0,
      view_count: 0,
      answer_count: q.answers?.length || 0 // Correctly count local answers
    }));

    res.status(200).json({ items: localItems });
  } catch (error) {
    console.error("Fetch Error:", error.message);
    res.status(500).json({ message: "Failed to fetch local questions." });
  }
});

// GET: Smart Detail Route (Handles MongoDB and Stack Overflow IDs)
app.get("/api/questions/local/:id", async (req, res) => {
  try {
    const { id } = req.params;
    
    if (mongoose.Types.ObjectId.isValid(id)) {
      const localQuestion = await Question.findById(id).populate("author", "username");
      if (localQuestion) {
        return res.json({
          title: localQuestion.title,
          body: localQuestion.body,
          tags: localQuestion.tags,
          owner: { display_name: localQuestion.author?.username || "Community Member" },
          score: 0,
          view_count: 0,
          answers: localQuestion.answers || [] // Include local answers
        });
      }
    }

    const apiURL = `https://api.stackexchange.com/2.3/questions/${id}?order=desc&sort=activity&site=stackoverflow&filter=withbody`;
    const response = await axios.get(apiURL);
    if (response.data.items?.length > 0) return res.json(response.data.items[0]);

    res.status(404).json({ message: "Question not found" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// --- ANSWERING ROUTES ---

// POST: Save a new answer to a specific local question
app.post("/api/questions/:id/answers", auth, async (req, res) => {
  try {
    const { id } = req.params;
    const { body } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Can only post answers to local discussions." });
    }

    const updatedQuestion = await Question.findByIdAndUpdate(
      id,
      { 
        $push: { 
          answers: { 
            body, 
            author: req.user.id, 
            createdAt: new Date() 
          } 
        } 
      },
      { new: true }
    );

    if (!updatedQuestion) {
      return res.status(404).json({ message: "Question not found." });
    }

    res.status(201).json({ message: "Answer posted successfully!", answer: { body, owner: req.user.id } });
  } catch (err) {
    res.status(500).json({ message: "Server error while posting answer." });
  }
});

// --- SERVER START ---
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("🔗 MongoDB connected");
    app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
  })
  .catch(err => console.error("❌ Connection error:", err));