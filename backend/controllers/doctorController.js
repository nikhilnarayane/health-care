
const User = require("../models/User");
const bcrypt = require("bcryptjs");

exports.registerDoctor = async (req, res) => {
  try {
    const {
      name,
      email,
      mobile,
      username,
      password,
      specialization,
      licenseNumber,
    } = req.body;

    if (
      !name ||
      !email ||
      !mobile ||
      !username ||
      !password ||
      !specialization ||
      !licenseNumber
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }

    const existing = await User.findOne({
      $or: [
        { email: email.toLowerCase().trim() },
        { username: username.toLowerCase().trim() },
        { licenseNumber: licenseNumber.trim() },
      ],
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: "Email, username or license number already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const doctor = await User.create({
      name,
      email: email.toLowerCase().trim(),
      mobile,
      username: username.toLowerCase().trim(),
      password: hashedPassword,
      role: "doctor",
      specialization,
      licenseNumber,
      isApproved: false,
    });

    res.status(201).json({
      success: true,
      message: "Doctor registration submitted. Awaiting admin approval.",
      doctor: {
        id: doctor._id,
        name: doctor.name,
        email: doctor.email,
        role: doctor.role,
        isApproved: doctor.isApproved,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Doctor registration failed",
    });
  }
};
