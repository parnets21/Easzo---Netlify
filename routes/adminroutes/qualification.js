const express = require("express");
const router = express.Router();
const qualificationController = require("../../controller/admincontroller/qualification");

router.post("/admin/addqualification", qualificationController.postaddqualification);
router.get("/getallqualification", qualificationController.getallqualification);
router.post("/admin/deletequalification/:id", qualificationController.postdeletequalification);
router.post("/admin/activequalification/:id", qualificationController.postactivequalification);
router.post("/admin/inactivequalification/:id", qualificationController.postinactivequalification);

module.exports = router;