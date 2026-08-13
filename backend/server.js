require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");

const {
  notFound,
  errorHandler,
} = require("./middleware/errorMiddleware");

const app = express();

const PORT = Number(process.env.PORT) || 5001;

const CLIENT_URL =
  process.env.CLIENT_URL || "http://localhost:5173";

// ===============================
// SECURITY
// ===============================

app.use(helmet());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});

app.use("/api", limiter);

// ===============================
// CORS
// ===============================

app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true,
  })
);

// ===============================
// BODY PARSER
// ===============================

app.use(express.json({ limit: "2mb" }));

// ===============================
// HEALTH CHECK
// ===============================

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "StaySpot API is running.",
  });
});

// ===============================
// AUTH ROUTES
// ===============================

app.use("/api/auth", authRoutes);

// ===============================
// 404
// ===============================

app.use(notFound);

// ===============================
// ERROR HANDLER
// ===============================

app.use(errorHandler);

// ===============================
// START SERVER
// ===============================

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log("");
      console.log("====================================");
      console.log("        StaySpot API Started");
      console.log("====================================");
      console.log(`Backend: http://localhost:${PORT}`);
      console.log(`Frontend: ${CLIENT_URL}`);
      console.log("====================================");
      console.log("");
    });
  } catch (error) {
    console.error("Failed to start StaySpot API:");
    console.error(error);
    process.exit(1);
  }
};

startServer();