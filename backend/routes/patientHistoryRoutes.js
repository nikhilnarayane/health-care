
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

const controller = require("../controllers/patientHistoryController");

// All routes require login
router.use(authMiddleware);

// Patient: own history
router.get(
  "/my-history",
  allowRoles("patient"),
  controller.getMyHistory
);

// Doctor: patient list
router.get(
  "/patients",
  allowRoles("doctor"),
  controller.getPatients
);

router.get(
  "/search",
  allowRoles("doctor"),
  controller.searchPatients
);

// Doctor: selected patient history
router.get(
  "/:patientId",
  allowRoles("doctor"),
  controller.getPatientHistory
);

// Doctor: add history
router.post(
  "/:patientId",
  allowRoles("doctor"),
  controller.addPatientHistory
);



module.exports = router;
