
const User = require("../models/User");
const bcrypt = require("bcryptjs");

// 1. First Admin Registration
const createFirstAdmin = async (req, res) => {
  try {
    const { name, email, mobile, username, password } = req.body;

    if (!name || !email || !mobile || !username || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const existingAdmin = await User.findOne({ role: "admin" });

    if (existingAdmin) {
      return res.status(403).json({
        success: false,
        message: "Admin already registered. Please login.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedUsername = username.trim().toLowerCase();

    const existingUser = await User.findOne({
      $or: [
        { email: normalizedEmail },
        { username: normalizedUsername },
      ],
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email or username already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    await User.create({
      name,
      email: normalizedEmail,
      mobile,
      username: normalizedUsername,
      password: hashedPassword,
      role: "admin",
      isApproved: true,
      isRejected: false,
    });

    res.status(201).json({
      success: true,
      message: "Admin registered successfully",
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Admin registration failed",
    });
  }
};

// 2. Register Admin
const registerAdmin = async (req, res) => {
  try {
    const { name, email, mobile, username, password } = req.body;

    if (!name || !email || !mobile || !username || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedUsername = username.trim().toLowerCase();

    const existing = await User.findOne({
      $or: [
        { email: normalizedEmail },
        { username: normalizedUsername },
      ],
    });

    if (existing) {
      return res.status(409).json({
        message: "Email or username already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    await User.create({
      name,
      email: normalizedEmail,
      mobile,
      username: normalizedUsername,
      password: hashedPassword,
      role: "admin",
      isApproved: true,
      isRejected: false,
    });

    res.status(201).json({
      success: true,
      message: "Admin created successfully",
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 3. Get all doctors with their current approval status
const getDoctors = async (req, res) => {
  try {
    const doctors = await User.find({
      role: "doctor",
    }).select("name email username mobile specialization licenseNumber isApproved isRejected createdAt");

    res.status(200).json({
      success: true,
      doctors,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPendingDoctors = async (req, res) => {
  try {
    const doctors = await User.find({
      role: "doctor",
      isApproved: false,
      isRejected: false,
    }).select("name email username mobile specialization licenseNumber isApproved isRejected createdAt");

    res.status(200).json({
      success: true,
      doctors,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 4. Approve Doctor
const approveDoctor = async (req, res) => {
  try {
    const doctor = await User.findOneAndUpdate(
      { _id: req.params.id, role: "doctor" },
      { isApproved: true, isRejected: false },
      { new: true }
    ).select("-password");

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor not found",
      });
    }

    res.json({
      success: true,
      message: "Doctor approved successfully",
      doctor,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 5. Reject Doctor
const rejectDoctor = async (req, res) => {
  try {
    const doctor = await User.findOneAndUpdate(
      { _id: req.params.id, role: "doctor" },
      { isApproved: false, isRejected: true },
      { new: true }
    ).select("-password");

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor not found",
      });
    }

    res.json({
      success: true,
      message: "Doctor rejected successfully",
      doctor,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 6. Get all patients with their current approval status
const getPatients = async (req, res) => {
  try {
    const patients = await User.find({
      role: "patient",
    }).select("name email username mobile isApproved isRejected createdAt");

    res.status(200).json({
      success: true,
      patients,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPendingPatients = async (req, res) => {
  try {
    const patients = await User.find({
      role: "patient",
      isApproved: false,
      isRejected: false,
    }).select("name email username mobile isApproved isRejected createdAt");

    res.status(200).json({
      success: true,
      patients,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 7. Approve Patient
const approvePatient = async (req, res) => {
  try {
    const patient = await User.findOneAndUpdate(
      { _id: req.params.id, role: "patient" },
      { isApproved: true, isRejected: false },
      { new: true }
    ).select("-password");

    if (!patient) {
      return res.status(404).json({
        message: "Patient not found",
      });
    }

    res.json({
      success: true,
      message: "Patient approved successfully",
      patient,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 8. Reject Patient
const rejectPatient = async (req, res) => {
  try {
    const patient = await User.findOneAndUpdate(
      { _id: req.params.id, role: "patient" },
      { isApproved: false, isRejected: true },
      { new: true }
    ).select("-password");

    if (!patient) {
      return res.status(404).json({
        message: "Patient not found",
      });
    }

    res.json({
      success: true,
      message: "Patient rejected successfully",
      patient,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Export all controllers
module.exports = {
  createFirstAdmin,
  registerAdmin,
  getDoctors,
  getPendingDoctors,
  approveDoctor,
  rejectDoctor,
  getPatients,
  getPendingPatients,
  approvePatient,
  rejectPatient,
};
