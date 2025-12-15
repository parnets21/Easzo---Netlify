const express = require("express");
const router = express.Router();
const subadminController = require("../../controller/admincontroller/subadmin");

router.post("/admin/addsubadmin", subadminController.postaddsubadmin);
router.get("/getallsubadmin", subadminController.getallsubadmin);
router.post("/admin/deletesubadmin/:id", subadminController.deletesubadmin);
router.get("/admin/getsubadmin/:id", subadminController.getsubadmin);

module.exports = router;