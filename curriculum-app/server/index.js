const express = require("express");
const cors = require("cors");
require("dotenv").config();
const db = require("./db");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

// Helper to fetch YouTube video URL from YouTube Data API
async function fetchYoutubeVideo(topic) {
  const apiKey = process.env.YOUTUBE_API_KEY;
  try {
    const response = await axios.get("https://www.googleapis.com/youtube/v3/search", {
      params: {
        key: apiKey,
        part: "snippet",
        q: topic,
        maxResults: 1,
        type: "video",
      },
    });

    if (response.data.items && response.data.items.length > 0) {
      const videoId = response.data.items[0].id.videoId;
      return `https://www.youtube.com/watch?v=${videoId}`;
    }
    return "N/A";
  } catch (error) {
    console.error("YouTube API error:", error.message);
    return "N/A";
  }
}

// ✅ Save student form data
app.post("/submit", (req, res) => {
  const { name, dob, course, year, subjects, weekly_hours } = req.body;
  const sql = `INSERT INTO students (name, dob, course, year, subjects, weekly_hours) VALUES (?, ?, ?, ?, ?, ?)`;

  db.query(
    sql,
    [name, dob, course, year, JSON.stringify(subjects), weekly_hours],
    (err, result) => {
      if (err) {
        console.error("❌ Database insert error:", err);
        return res.status(500).json({ error: "Failed to insert data" });
      }
      res.json({ message: "✅ Data inserted successfully" });
    }
  );
});

// ✅ Generate curriculum using Ollama
app.post("/generate-curriculum", async (req, res) => {
  const { course } = req.body;

  const prompt = `Divide the course "${course}" into a 4-week curriculum. For each week, list 3–5 key topics to be covered. Return the result in JSON format like this:
{
  "Week 1": ["Topic A", "Topic B"],
  "Week 2": ["Topic C", "Topic D"],
  "Week 3": ["Topic E", "Topic F"],
  "Week 4": ["Topic G", "Topic H"]
}`;

  try {
    const response = await axios.post("http://localhost:11434/api/generate", {
      model: "llama3",
      prompt,
      stream: false
    });

    const raw = response.data.response;
    console.log("🧠 LLM Raw Response:\n", raw);

    const match = raw.match(/\{[\s\S]*?\}/);
    if (!match) throw new Error("No valid JSON block found in LLM response.");

    const curriculum = JSON.parse(match[0]);
    res.json({ curriculum });
  } catch (error) {
    console.error("🔥 Curriculum generation error:", error.message);
    if (error.response?.data)
      console.error("❗ LLM Error Response:", error.response.data);
    res
      .status(500)
      .json({ error: "Failed to generate curriculum. Check LLM setup." });
  }
});

// ✅ Catch unhandled errors
process.on("unhandledRejection", (err) => {
  console.error("💥 Unhandled Promise Rejection:", err);
});
process.on("uncaughtException", (err) => {
  console.error("💥 Uncaught Exception:", err);
});

// ✅ Start the server
const PORT = 5000;
console.log("⚙️ Attempting to start server...");
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});

// ✅ Fetch topic explanation, YouTube & resources from Ollama + YouTube API
app.post("/topic-details", async (req, res) => {
  const { topic } = req.body;

  const prompt = `Give a detailed explanation of the topic "${topic}" with a paragraph of explanation, and 2-3 extra resources from reputable websites. 

If you do not know valid resources, write "N/A" for those fields. 

Return the result in JSON format exactly like this:

{
  "description": "....",
  "extra_resources": ["https://...", "https://..."]
}`;

  try {
    // Get explanation + extra resources from LLM (without YouTube link)
    const response = await axios.post("http://localhost:11434/api/generate", {
      model: "llama3",
      prompt,
      stream: false,
    });

    const raw = response.data.response;
    console.log("📦 LLM Topic Response:\n", raw);

    const match = raw.match(/\{[\s\S]*?\}/);
    if (!match) throw new Error("No valid JSON block found in topic response");

    const topicDetails = JSON.parse(match[0]);

    // Now get a valid YouTube video URL from YouTube Data API
    const youtube_url = await fetchYoutubeVideo(topic);

    res.json({
      description: topicDetails.description,
      youtube_url,
      extra_resources: topicDetails.extra_resources || [],
    });
  } catch (error) {
    console.error("🔥 Topic generation error:", error.message);
    if (error.response?.data)
      console.error("❗ LLM Error Response:", error.response.data);
    res.status(500).json({ error: "Failed to fetch topic details" });
  }
});

// 📦 Add this endpoint to fetch real Google search results
app.get("/resources/:topic", async (req, res) => {
  const topic = req.params.topic;
  const apiKey = process.env.GOOGLE_API_KEY; // ← put in your .env
  const cx = process.env.GOOGLE_CX; // ← your Search Engine ID

  try {
    const response = await axios.get("https://www.googleapis.com/customsearch/v1", {
      params: {
        key: apiKey,
        cx,
        q: topic,
        num: 3,
      },
    });

    const links = response.data.items.map((item) => ({
      title: item.title,
      link: item.link,
      snippet: item.snippet,
    }));

    res.json({ resources: links });
  } catch (error) {
    console.error("Google Search API error:", error.message);
    res.status(500).json({ error: "Failed to fetch search results" });
  }
});
