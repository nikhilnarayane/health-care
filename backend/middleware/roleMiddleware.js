
const User = require("../models/User");

const allowRoles = (...roles) => {
  return async (req, res, next) => {
    try {
      const user = await User.findById(req.user.id);

      if (!user) {
        return res.status(401).json({
          success: false,
          message: "User not found",
        });
      }

      if (!roles.includes(user.role)) {
        return res.status(403).json({
          success: false,
          message: "Access denied",
        });
      }

      req.currentUser = user;
      next();
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Authorization failed",
      });
    }
  };
};

module.exports = allowRoles;
