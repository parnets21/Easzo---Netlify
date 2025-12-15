const express = require("express");
const pricelistController = require("../../controller/admincontroller/pricelist");
const router = express.Router();

router.post("/postprice", pricelistController.postprice);
router.get("/getprice", pricelistController.getprice);
router.post("/deleteprice/:id", pricelistController.deleteprice);
router.post(
  "/getnurseappointmentprice",
  pricelistController.getnurseappointmentprice
);
router.post("/getdoctorprice", pricelistController.getdoctorprice);

module.exports = router;
