const express = require("express");
const router = express.Router();
const axios = require("axios");

// GET /api/questions
router.get("/", async (req, res) => {
  try {
    const { filter, tag } = req.query;

    // 1. Force the filter to lowercase. 
    // This makes "Newest", "newest", and "NEWEST" all equal "newest".
    const safeFilter = filter ? filter.toLowerCase() : "newest";

    let apiUrl = "";

    // 2. Select the correct API URL based on the lowercase filter
    switch (safeFilter) {
      case "newest":
        // Sort by creation date
        apiUrl = "https://api.stackexchange.com/2.3/questions?order=desc&sort=creation&site=stackoverflow&filter=withbody";
        break;

      case "active":
        // Sort by last activity
        apiUrl = "https://api.stackexchange.com/2.3/questions?order=desc&sort=activity&site=stackoverflow&filter=withbody";
        break;

      case "bountied":
        // FEATURED endpoint for bounties
        apiUrl = "https://api.stackexchange.com/2.3/questions/featured?order=desc&sort=activity&site=stackoverflow&filter=withbody";
        break;

      case "unanswered":
        // NO-ANSWERS endpoint
        apiUrl = "https://api.stackexchange.com/2.3/questions/no-answers?order=desc&sort=creation&site=stackoverflow&filter=withbody";
        break;

      default:
        // Default fallback (Active)
        console.log(`[Backend] Unknown filter "${safeFilter}", defaulting to Active`);
        apiUrl = "https://api.stackexchange.com/2.3/questions?order=desc&sort=activity&site=stackoverflow&filter=withbody";
    }

    // 3. Add Tag if it exists
    if (tag) {
      apiUrl += `&tagged=${encodeURIComponent(tag)}`;
    }

    // 4. LOGGING: Look for this message in your terminal to confirm the new code is running!
    console.log(`[Backend] Fetching -> Filter: ${safeFilter} | URL: ${apiUrl}`);

    const response = await axios.get(apiUrl);
    res.json({ items: response.data.items || [] });

  } catch (error) {
    console.error("[Backend Error]", error.message);
    res.status(500).json({ message: "Error fetching questions" });
  }
});

// Single Question Route
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const response = await axios.get(
      `https://api.stackexchange.com/2.3/questions/${id}?order=desc&sort=activity&site=stackoverflow&filter=withbody`
    );
    if (response.data.items && response.data.items.length > 0) {
      res.json(response.data.items[0]);
    } else {
      res.status(404).json({ message: "Question not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "Error fetching question detail" });
  }
});

module.exports = router;