const express = require("express");
const packageController = require("../../controller/admincontroller/packages");
const router = express.Router();

router.post("/postpackage", packageController.postpackage);
router.get("/getpackage", packageController.getpackage);
router.post("/deletepakcage/:id", packageController.deletepakcage);
router.post(
  "/getnurseappointmentprice",
  packageController.getnurseappointmentprice
);

module.exports = router;
