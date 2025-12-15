const express = require("express");
const router = express.Router();
const doctorreviewController = require("../../controller/doctorscontroller/doctorreview");

router.post("/adddoctorreview", doctorreviewController.postadddoctorreview);
router.get("/allpendingdoctorreview", doctorreviewController.getallpendingdoctorreview);
router.get("/allaccepteddoctorreview", doctorreviewController.getallaccepteddoctorreview);
router.get("/allrejecteddoctorreview", doctorreviewController.getallrejecteddoctorreview);
router.get("/doctor/review/:id", doctorreviewController.getdoctorreview);
router.post("/acceptdoctorreview/:id", doctorreviewController.postacceptdoctorreview);
router.post("/rejectdoctorreview/:id", doctorreviewController.postrejectdoctorreview);


module.exports = router;