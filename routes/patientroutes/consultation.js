const express = require("express");
const router = express.Router();
const consultationController = require("../../controller/patientscontroller/consultation");

router.post("/book", consultationController.postaddconsultation);
router.get(
  "/patientconsultation/:id",
  consultationController.getpatientconsultation
);
router.get(
  "/doctorconsultation/:id",
  consultationController.getdoctorconsultation
);
router.get(
  "/consultationmetrix/:id",
  consultationController.getconsultationmetrix
);
router.get(
  "/dailyconsultationmetrix/:id",
  consultationController.getdailyconsultationmetrix
);
router.get(
  "/weeklyconsultationmetrix/:id",
  consultationController.getweeklyconsultationmetrix
);
router.get(
  "/monthlyconsultationmetrix/:id",
  consultationController.getmonthlyconsultationmetrix
);
router.get(
  "/patientupcomingconsultation/:id",
  consultationController.getupcomingpatientconsultation
);
router.get(
  "/doctorupcomingconsultation/:id",
  consultationController.getupcomingdoctorconsultation
);
router.post("/accept/:id", consultationController.postacceptconsultation);
router.post("/cancel/:id", consultationController.postcancelconsultation);
router.post("/complete/:id", consultationController.postcompleteconsultation);
router.post("/homeontheway/:id", consultationController.posthomeonthewayconsultation);
router.post("/homereached/:id", consultationController.posthomereachedconsultation);
router.post("/homecompleted/:id", consultationController.posthomecompletedconsultation);
router.get(
  "/allpendingconsultation",
  consultationController.getpendingconsultation
);
router.get(
  "/allacceptedconsultation",
  consultationController.getacceptedconsultation
);
router.get(
  "/allcompletedconsultation",
  consultationController.getcompletedconsultation
);
router.get(
  "/allcancelledconsultation",
  consultationController.getcancelledconsultation
);

module.exports = router;
