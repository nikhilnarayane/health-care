
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  })
);

// Authentication
app.use("/api/auth", require("./routes/authRoutes"));

// Doctor routes
app.use("/api/doctors", require("./routes/doctorRoutes"));

// Patient history routes
app.use(
  "/api/patient-history",
  require("./routes/patientHistoryRoutes")
);

// Admin routes
app.use("/api/admin", require("./routes/adminRoutes"));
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

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}).catch((error) => {
  console.error("Database connection failed:", error);
  process.exit(1);
});
