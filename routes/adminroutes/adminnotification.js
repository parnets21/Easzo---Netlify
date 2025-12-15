const express = require("express");
const router = express.Router();
const adminnotificationController = require("../../controller/admincontroller/adminnotification");

router.post("/admin/postadminnotification", adminnotificationController.addadminnotification);
router.get("/getadminnotification", adminnotificationController.getadminnotification);

router.post("/deleteadminnotification/:id", adminnotificationController.deleteadminnotification);

module.exports = router;