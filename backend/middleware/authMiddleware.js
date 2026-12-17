const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authorization token is missing",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );
    console.log("JWT_SECRET available:", !!process.env.JWT_SECRET);
    req.user = decoded;

    console.log("Authenticated user:", {
      id: decoded.id,
      role: decoded.role,
    });

    next();

  } catch (error) {
    console.log("JWT verification failed:", error.message);

    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

const adminOnly = (req, res, next) => {
  if (req.user?.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Admin access required",
      currentRole: req.user?.role,
    });
  }

  next();
};

module.exports = authMiddleware;
module.exports.adminOnly = adminOnly;