
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const adminController = require("../controllers/adminController");

// Check controller functions
console.log("Admin Controller Functions:");

Object.entries(adminController).forEach(([key, value]) => {
  console.log(`${key}: ${typeof value}`);
});

// First admin registration
router.post("/register", adminController.createFirstAdmin);

// Check middleware
router.use(authMiddleware);
router.use(authMiddleware.adminOnly);

// Admin management
router.post("/admins", adminController.registerAdmin);

// Doctor management
router.get("/doctors", adminController.getDoctors);
router.get("/doctors/pending", adminController.getPendingDoctors);
router.patch("/doctors/:id/approve", adminController.approveDoctor);
router.patch("/doctors/:id/reject", adminController.rejectDoctor);

// Patient management
router.get("/patients", adminController.getPatients);
router.get("/patients/pending", adminController.getPendingPatients);
router.patch("/patients/:id/approve", adminController.approvePatient);
router.patch("/patients/:id/reject", adminController.rejectPatient);

module.exports = router;
