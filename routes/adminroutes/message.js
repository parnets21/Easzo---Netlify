const express = require("express");
const router = express.Router();
const messageController = require("../../controller/admincontroller/message");
const multer = require("multer");

var storage = multer.diskStorage({
    destination: function (req, file, cb) {
    //   if (file.fieldname === "profileimage") {
        cb(null, "public/msgimage");
    //   } else { 
    //     cb(null, "public/doctor/idproof");
    //   }     
    },
    filename: function (req, file, cb) {
      cb(null,  file.originalname);
    },
  });
  
  const upload = multer({ storage: storage });

router.post("/addmessage", messageController.postaddmessage);
router.post("/addimagemessage", upload.any(), messageController.postaddimagemessage);
router.get("/getmessage/:senderId/:receiverId", messageController.getmessage);

module.exports = router;