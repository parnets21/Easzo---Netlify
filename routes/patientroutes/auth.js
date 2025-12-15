const express = require("express");
const router = express.Router();
const authController = require("../../controller/patientscontroller/auth");
const multer = require("multer");

var storage = multer.diskStorage({
    destination: function (req, file, cb) {
    //   if (file.fieldname === "profileimage") {
        cb(null, "public/patient/profile");
    //   } else { 
    //     cb(null, "public/doctor/idproof");
    //   }     
    },
    filename: function (req, file, cb) {
      cb(null, Date.now() + "_" + file.originalname);
    },
  });
  
  const upload = multer({ storage: storage });

// Middleware to extract profileimage from req.files and set it to req.file
const extractProfileImage = (req, res, next) => {
  if (req.files && req.files.length > 0) {
    const profileImageFile = req.files.find(file => file.fieldname === 'profileimage');
    if (profileImageFile) {
      req.file = profileImageFile;
    }
  }
  next();
};

router.post("/signup", upload.any(), extractProfileImage, authController.postSignup);
router.post("/signin", authController.postSignin);
router.get("/signout/:id", authController.getsignout);
router.get("/status/:id", authController.statuscheck);
router.post("/sendmail", authController.postmail);
router.post("/changepassword", authController.changePassword);
module.exports = router;