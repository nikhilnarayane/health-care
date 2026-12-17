const authService = require("../services/authService");

const register = async (req, res) => {
  try {
    const user = await authService.registerUser(req.body);

    return res.status(201).json({
      success: true,
      message: "Registration successful",
      user,
    });
  } catch (error) {
    console.error("REGISTER ERROR:", error);

    const statusCode =
      error.code === 11000 || error.message.includes("already exists")
        ? 409
        : error.message.includes("required") ||
            error.message.includes("at least")
          ? 400
          : 500;

    return res.status(statusCode).json({
      success: false,
      message: statusCode === 500 ? "Registration failed" : error.message,
    });
  }
};

const login = async (req, res) => {
  const { role } = req.body;

  if (role && !["patient", "doctor", "admin"].includes(role)) {
    return res.status(400).json({
      success: false,
      message: "Invalid account role",
    });
  }

  try {
    const result = await authService.loginUser(req.body);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      ...result,
    });
  } catch (error) {
    const statusCode =
      error.message.includes("required") ? 400 :
      error.message.includes("approval") ? 403 :
      error.message.includes("role") ? 403 :
      error.message.includes("Invalid email/username or password") ? 401 : 500;

    if (statusCode === 500) {
      console.error("LOGIN ERROR:", error);
    }

    return res.status(statusCode).json({
      success: false,
      message:
        statusCode === 401
          ? "Invalid email/username or password"
          : statusCode === 500
            ? "Login failed"
            : error.message,
    });
  }
};

const getProfile = async (req, res) => {
  try {
    const user = await authService.getUserProfile(req.user.id);

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

const logout = (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Logout successful",
  });
};

module.exports = {
  register,
  login,
  getProfile,
  logout,
};
