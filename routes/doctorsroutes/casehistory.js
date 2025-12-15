const express = require("express");
const router = express.Router();
const casehistoryController = require("../../controller/doctorscontroller/casehistory");

router.post("/doctor/casehistory", casehistoryController.postaddcasehistory);
router.get("/patient/casehistory/:id", casehistoryController.getpatientcasehistory);
router.get("/doctor/casehistory/:id", casehistoryController.getdoctorcasehistory);

module.exports = router;