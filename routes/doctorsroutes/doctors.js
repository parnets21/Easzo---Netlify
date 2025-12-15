const express = require("express");
const router = express.Router();
const doctorController = require("../../controller/doctorscontroller/doctors");
const multer = require("multer");

var storage = multer.diskStorage({
  destination: function (req, file, cb) {
    if (file.fieldname === "profileimage") {
      cb(null, "public/doctor/profile");
    } else {
      cb(null, "public/doctor/idproof");
    }
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "_" + file.originalname);
  },
});

const upload = multer({ storage: storage });

router.post("/doctor/addtimeslot", doctorController.postaddDoctortimeslots);
router.get("/doctor/timeslot/:id/:day", doctorController.getdoctortimeslot);
router.post("/doctor/addslot", doctorController.postaddslots);
router.get("/doctor/slot/:id/:day/:daytype", doctorController.getdoctorslot);
router.get("/doctor/dateslot/:id/:day", doctorController.getdoctordateslot);
router.post("/doctor/updatetimeslot", doctorController.updatetimeslot);
router.post("/doctor/updatedefaultslot", doctorController.postupdateslot);
router.post(
  "/doctor/updateprofile",
  upload.any(),
  doctorController.updatedoctordetails
);
router.post("/doctor/updatefee", doctorController.updatefee);
router.post("/doctor/updatefeefirst", doctorController.updatefeefirst);
router.post("/doctor/updatebank", doctorController.updatebankdetails);
router.post(
  "/doctor/updatebanksecond",
  doctorController.updatebankdetailsrequest
);
router.get("/doctor/alldoctors", doctorController.getalldoctor);
router.get("/doctor/profile/:id", doctorController.getdoctorprofile);
router.post("/doctor/deleteslot/:id", doctorController.postdeleteslot);
router.post("/doctor/approvedoctor/:id", doctorController.postapprovedoctor);
router.post("/doctor/pendingdoctor/:id", doctorController.postpendingdoctor);
router.post("/doctor/rejecteddoctor/:id", doctorController.postrejecteddoctor);
router.post("/blockdoctor/:id", doctorController.postblockdoctor);
router.post("/unblockdoctor/:id", doctorController.postunblockdoctor);
router.get("/doctor/allapproved", doctorController.getapproveddoctor);
router.get("/doctor/allnotapproved", doctorController.getnotapproveddoctor);
router.get("/doctor/allpendingdoctor", doctorController.getallpendingdoctor);
router.get("/doctor/allrejecteddoctor", doctorController.getallrejecteddoctor);
router.get("/doctor/allblockeddoctor", doctorController.getallblockeddoctor);
router.get("/doctor/allactivedoctor", doctorController.getallactivedoctor);
router.get("/doctor/allonlinedoctor", doctorController.getallonlinedoctor);
router.get("/doctor/allinactivedoctor", doctorController.getallinactivedoctor);
router.post("/doctor/doctorcontact", doctorController.postdoctorcontact);
router.get("/doctor/getdoctorcontact", doctorController.getdoctorcontact);

router.get(
  "/doctor/getnotapprovedfeedetails",
  doctorController.getallnotapprovedfeedetails
);
router.post(
  "/doctor/approvefeedetails/:id",
  doctorController.postapprovefeedetails
);
router.post(
  "/doctor/rejectedfeedetails/:id",
  doctorController.postrejectfeedetails
);
router.get(
  "/doctor/getnotapprovedbankdetails",
  doctorController.getallnotapprovedbankdetails
);
router.post(
  "/doctor/approvebankdetails/:id",
  doctorController.postapprovebankdetails
);
router.post(
  "/doctor/rejectedbankdetails/:id",
  doctorController.postrejectbankdetails
);
router.get(
  "/doctor/allnotification/:id",
  doctorController.getdoctornotification
);
router.get(
  "/doctor/notificationcount/:id",
  doctorController.getdoctorunseennotification
);
router.post(
  "/doctor/seennotification/:id",
  doctorController.postdoctorseennotification
);
router.post("/doctor/socketid", doctorController.updatesocketid);
router.get("/getpatientdoctorslot/:id", doctorController.getpatientdoctorslot);
router.post("/getonlinepatientdoctor", doctorController.getonlinepatientdoctor);
router.post("/getonlinepatientsosdoctor", doctorController.getonlinepatientsosdoctor);
router.post("/getpatientnurse", doctorController.getpatientnurse);
router.post("/getotherservice", doctorController.getotherservice);
router.post("/doctorstatus/:id", doctorController.doctorstatus); 
router.post("/assigndoctorcontact/:id", doctorController.assigndoctorcontact); 

module.exports = router;
