
const authRepository = require("../repositories/authRepository");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");

// REGISTER BUSINESS LOGIC
const registerUser = async (userData) => {
  const { name, email, mobile, username, password } = userData;

  // Validation
  if (!name || !email || !mobile || !username || !password) {
    throw new Error("All fields are required");
  }

  if (password.length < 8) {
    throw new Error("Password must contain at least 8 characters");
  }

  // Normalize input
  const normalizedEmail = email.trim().toLowerCase();
  const normalizedUsername = username.trim().toLowerCase();

  // Check duplicate email
  const existingEmail = await authRepository.findByEmail(
    normalizedEmail
  );

  if (existingEmail) {
    throw new Error("Email already exists");
  }

  // Check duplicate username
  const existingUsername = await authRepository.findByUsername(
    normalizedUsername
  );

  if (existingUsername) {
    throw new Error("Username already exists");
  }

  // Encrypt password
  const hashedPassword = await bcrypt.hash(password, 12);

  // Save user
  const user = await authRepository.createUser({
    name: name.trim(),
    email: normalizedEmail,
    mobile: mobile.trim(),
    username: normalizedUsername,
    password: hashedPassword
  });

  return {
    id: user._id,
    name: user.name,
    email: user.email,
    username: user.username
  };
};

// LOGIN BUSINESS LOGIC
const loginUser = async (loginData) => {
  const { loginId, password, role } = loginData;

  if (!loginId || !password) {
    throw new Error("Email/Username and password are required");
  }

  const normalizedLoginId = loginId.trim().toLowerCase();

  // Find user
  const user = await authRepository.findByEmailOrUsername(
    normalizedLoginId
  );

  if (!user) {
    throw new Error("Invalid email/username or password");
  }

  // Compare password
  const isMatch = await bcrypt.compare(
    password,
    user.password
  );

  if (!isMatch) {
    throw new Error("Invalid email/username or password");
  }

  if (role && user.role !== role) {
    throw new Error("This account does not have the requested role");
  }

  if (
    ["patient", "doctor"].includes(user.role) &&
    !user.isApproved
  ) {
    throw new Error("Account pending admin approval");
  }

  // Generate JWT
  const token = generateToken(user);

  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      mobile: user.mobile,
      username: user.username,
      role: user.role
    }
  };
};

// GET PROFILE BUSINESS LOGIC
const getUserProfile = async (userId) => {
  const user = await authRepository.findUserById(userId);

  if (!user) {
    throw new Error("User not found");
  }

  return user;
};

module.exports = {
  registerUser,
  loginUser,
  getUserProfile
};
