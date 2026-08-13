require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const connectDB = require("./config/db");

const app = express();

const PORT = Number(process.env.PORT) || 5001;

const CLIENT_URL =
  process.env.CLIENT_URL || "http://localhost:5173";

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(helmet());

app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true,
  })
);

app.use(express.json({ limit: "2mb" }));

app.use(limiter);

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "StaySpot API is running",
  });
});

// Root
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to StaySpot API",
  });
});

// 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("Server Error:", err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal server error",
  });
});

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log("");
      console.log("=================================");
      console.log("        StaySpot API");
      console.log("=================================");
      console.log(`Server: http://localhost:${PORT}`);
      console.log(`Client: ${CLIENT_URL}`);
      console.log("=================================");
      console.log("");
    });
  } catch (error) {
    console.error("Failed to start StaySpot API");
    process.exit(1);
  }
};

startServer();