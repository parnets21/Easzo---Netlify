const express = require("express");
const router = express.Router();
const cityController = require("../../controller/admincontroller/city");

router.post("/postcity", cityController.addcity);
router.post("/getstatecity", cityController.getstatecity);
router.get("/getcity", cityController.getcity);
router.post("/deletecity/:id", cityController.deletecity);

module.exports = router;
