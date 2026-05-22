const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const axios = require("axios");

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const API_KEY = process.env.CURRENTS_API_KEY;
const BASE_URL = "https://api.currentsapi.services/v1";

// Middleware
app.use(cors());
app.use(express.json());

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Error:", err);
  res.status(500).json({
    status: "error",
    message: "Internal server error",
    error: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
});

// Routes

/**
 * GET /api/latest-news
 * Fetch latest news articles with optional filters
 * Query Parameters:
 *   - language: Language code (default: en)
 *   - country: 2-letter country code
 *   - category: News category
 *   - page_number: Page number (default: 1)
 *   - page_size: Results per page (default: 30, max: 300)
 */
app.get("/api/latest-news", async (req, res) => {
  try {
    const {
      language = "en",
      country,
      category,
      page_number = 1,
      page_size = 30,
      domain,
      domain_not,
      author,
    } = req.query;

    // Build query parameters
    const params = {
      apiKey: API_KEY,
      language,
      page_number,
      page_size,
    };

    if (country) params.country = country;
    if (category) params.category = category;
    if (domain) params.domain = domain;
    if (domain_not) params.domain_not = domain_not;
    if (author) params.author = author;

    // Fetch from CurrentsAPI
    const response = await axios.get(`${BASE_URL}/latest-news`, { params });

    res.json(response.data);
  } catch (error) {
    console.error("API Error:", error.response?.data || error.message);
    res.status(error.response?.status || 500).json({
      status: "error",
      message: error.response?.data?.message || "Failed to fetch news",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
});

/**
 * GET /api/search
 * Search for news articles
 * Query Parameters:
 *   - keywords: Search keywords
 *   - language: Language code (default: en)
 *   - country: 2-letter country code
 *   - category: News category
 *   - page_number: Page number (default: 1)
 *   - page_size: Results per page (default: 30)
 */
app.get("/api/search", async (req, res) => {
  try {
    const {
      keywords,
      language = "en",
      country,
      category,
      page_number = 1,
      page_size = 30,
    } = req.query;

    if (!keywords) {
      return res.status(400).json({
        status: "error",
        message: "keywords parameter is required",
      });
    }

    const params = {
      apiKey: API_KEY,
      keywords,
      language,
      page_number,
      page_size,
    };

    if (country) params.country = country;
    if (category) params.category = category;

    const response = await axios.get(`${BASE_URL}/search`, { params });

    res.json(response.data);
  } catch (error) {
    console.error("API Error:", error.response?.data || error.message);
    res.status(error.response?.status || 500).json({
      status: "error",
      message: error.response?.data?.message || "Search failed",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
});

/**
 * GET /api/available/languages
 * Get available languages
 */
app.get("/api/available/languages", async (req, res) => {
  try {
    const response = await axios.get(`${BASE_URL}/available/languages`, {
      params: { apiKey: API_KEY },
    });
    res.json(response.data);
  } catch (error) {
    console.error("API Error:", error.message);
    res.status(500).json({
      status: "error",
      message: "Failed to fetch languages",
    });
  }
});

/**
 * GET /api/available/regions
 * Get available regions/countries
 */
app.get("/api/available/regions", async (req, res) => {
  try {
    const response = await axios.get(`${BASE_URL}/available/regions`, {
      params: { apiKey: API_KEY },
    });
    res.json(response.data);
  } catch (error) {
    console.error("API Error:", error.message);
    res.status(500).json({
      status: "error",
      message: "Failed to fetch regions",
    });
  }
});

/**
 * Health check endpoint
 */
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Daily News API is running",
    timestamp: new Date().toISOString(),
  });
});

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    message: "Daily News API",
    version: "1.0.0",
    endpoints: {
      "GET /api/latest-news": "Fetch latest news articles",
      "GET /api/search": "Search for news articles",
      "GET /api/available/languages": "Get available languages",
      "GET /api/available/regions": "Get available regions",
      "GET /api/health": "Health check",
    },
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    status: "error",
    message: "Endpoint not found",
    path: req.originalUrl,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║     Daily News API Server Running      ║
║════════════════════════════════════════║
║ Server:  http://localhost:${PORT}         
║ Status:  Active
║ API Key: ${API_KEY ? "✓ Configured" : "✗ Missing - Set in .env"}
╚════════════════════════════════════════╝
  `);
});

// Graceful shutdown
process.on("SIGTERM", () => {
  console.log("SIGTERM received. Closing server...");
  process.exit(0);
});
