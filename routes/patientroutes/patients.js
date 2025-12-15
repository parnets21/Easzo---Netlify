const express = require("express");
const router = express.Router();

const patientController = require("../../controller/patientscontroller/patients");
const multer = require("multer");

var storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "public/patients/profile");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "_" + file.originalname);
  },
});

const upload = multer({ storage: storage });

// router.post("/patient/addprofile", upload.single("profileimage"), patientController.postaddpatientdetail);
// router.post("/patient/addaddress", patientController.postaddpatientaddress);
router.post("/patient/addfamily", patientController.postaddpatientfamily);
router.get("/patient/profile/:id", patientController.getpatientprofile);
// router.get("/patient/address/:id", patientController.getpatientaddress);
router.get("/patient/family/:id", patientController.getpatientfamily);
router.get("/patient/alldetails/:id", patientController.getpatientdetails);
router.post("/patient/socketid", patientController.updatesocketid);
router.post("/patient/updatelocation", patientController.updatelocation);
router.post(
  "/patient/updateprofile",
  upload.single("profileimage"),
  patientController.updatepatientdetails
);
// router.post("/patient/updateaddress",  patientController.updatepatientaddress);
router.post(
  "/patient/deletefamily/:id",
  patientController.postdeletefamilymembers
);
// router.get("/patient/allpatients", patientController.getallpatientdetail);
router.post("/blockpatient/:id", patientController.postblockpatient);
router.post("/unblockpatient/:id", patientController.postunblockpatient);
router.post(
  "/patient/updatepatientwallet",
  patientController.updatepatientwallet
);
router.post(
  "/patient/addpatientwallet",
  patientController.postaddpatientwallet
);
router.get("/patient/wallet/:id", patientController.getpatientwallet);
router.post("/deletepatient/:id", patientController.deletepatient);
router.post("/patient/patientcontact", patientController.postpatientcontact);
router.get("/patient/getpatientcontact", patientController.getpatientcontact);
router.get("/patient/allpatientdetails", patientController.getpatients);
router.post("/patient/postcontactmail", patientController.postcontactmail);
router.post("/assignpatientcontact/:id", patientController.assignpatientcontact);

module.exports = router;
