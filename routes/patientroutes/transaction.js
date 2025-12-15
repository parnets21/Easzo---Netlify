const express = require("express");
const router = express.Router();
const transactionController = require("../../controller/patientscontroller/transaction");

router.post(
  "/posttransactionorderdetails",
  transactionController.posttransactionorderdetails
);
router.get(
  "/gettransaction",
  transactionController.gettransaction
);

module.exports = router;
