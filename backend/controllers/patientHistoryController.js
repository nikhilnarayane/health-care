
const User = require("../models/User");
const PatientHistory = require("../models/PatientHistory");

// Doctor: Get all patients
exports.getPatients = async (req, res) => {
  try {
    const patients = await User.find({ role: "patient" })
      .select("name email username mobile");

    res.status(200).json({
      success: true,
      patients,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch patients",
    });
  }
};

// Patient: Get own history
exports.getMyHistory = async (req, res) => {
  try {
    const history = await PatientHistory.find({
      patient: req.user.id,
    })
      .populate("doctor", "name")
      .sort({ visitDate: -1 });

    res.status(200).json({
      success: true,
      history,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch history",
    });
  }
};

// Doctor: Get a selected patient's history
exports.getPatientHistory = async (req, res) => {
  try {
    const patient = await User.findOne({
      _id: req.params.patientId,
      role: "patient",
    }).select("name email username mobile");

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: "Patient not found",
      });
    }

    const history = await PatientHistory.find({
      patient: patient._id,
    })
      .populate("doctor", "name")
      .sort({ visitDate: -1 });

    res.status(200).json({
      success: true,
      patient,
      history,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch patient history",
    });
  }
};

// Doctor: Add patient history
exports.addPatientHistory = async (req, res) => {
  try {
    const {
      diagnosis,
      symptoms,
      treatment,
      notes,
      visitDate,
    } = req.body;

    if (!diagnosis || !diagnosis.trim()) {
      return res.status(400).json({
        success: false,
        message: "Diagnosis is required",
      });
    }

    const patient = await User.findOne({
      _id: req.params.patientId,
      role: "patient",
    });

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: "Patient not found",
      });
    }

    const history = await PatientHistory.create({
      patient: patient._id,
      doctor: req.currentUser._id,
      diagnosis,
      symptoms,
      treatment,
      notes,
      visitDate: visitDate || Date.now(),
    });

    const savedHistory = await history.populate("doctor", "name");

    res.status(201).json({
      success: true,
      message: "Patient history added successfully",
      history: savedHistory,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to add patient history",
    });
  }
};

// Search patients by name, email, or MongoDB ID
exports.searchPatients = async (req, res) => {
  try {
    const search = req.query.search?.trim();

    if (!search) {
      return res.status(400).json({
        success: false,
        message: "Please enter patient name or ID",
      });
    }

    const conditions = [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
      { username: { $regex: search, $options: "i" } },
    ];

    if (/^[a-fA-F0-9]{24}$/.test(search)) {
      conditions.push({ _id: search });
    }

    const patients = await User.find({
      role: "patient",
      $or: conditions,
    })
      .select("name email username mobile")
      .limit(20);

    res.status(200).json({
      success: true,
      patients,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Patient search failed",
    });
  }
};
