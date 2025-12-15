const express = require("express");
const router = express.Router();
const stateController = require("../../controller/admincontroller/state");

router.post("/poststate", stateController.addstate);
router.post("/getcountrystate", stateController.getcountrystate);
router.get("/getstate", stateController.getstate);
router.post("/deletestate/:id", stateController.deletestate);

module.exports = router;
