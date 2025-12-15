const express = require("express");
const router = express.Router();
const prescriptionController = require("../../controller/doctorscontroller/prescription");

router.post("/doctor/prescription", prescriptionController.postaddprescription);
router.get("/patient/prescription/:id", prescriptionController.getpatientprescription);
router.get("/doctor/prescription/:id", prescriptionController.getdoctorprescription);
router.get("/patient/allprescription", prescriptionController.getallpatientprescription);

module.exports = router;