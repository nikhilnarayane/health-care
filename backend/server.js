
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");

dotenv.config();

const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser());

// CORS configuration
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Authentication routes
app.use("/api/auth", require("./routes/authRoutes"));

// Doctor routes
app.use("/api/doctors", require("./routes/doctorRoutes"));

// Patient history routes
app.use("/api/patient-history", require("./routes/patientHistoryRoutes"));

// Admin routes
app.use("/api/admin", require("./routes/adminRoutes"));

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Healthcare API is healthy",
  });
});

// Root API
app.get("/", (req, res) => {
  res.send("Healthcare API Running Successfully");
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
};

startServer();
