const express = require("express");
const router = express.Router();
const authController = require("../../controller/doctorscontroller/auth");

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



router.post("/signup", upload.any(), authController.postSignup);
router.post("/signin", authController.postSignin);
router.get("/signout/:id", authController.getsignout);
router.get("/status/:id", authController.statuscheck);
router.post("/sendmail", authController.postmail);
router.post("/changepassword", authController.changePassword);
router.get("/alldoctor", authController.alldoctor);

module.exports = router;