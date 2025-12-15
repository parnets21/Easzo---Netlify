const sliderController = require("../../controller/admincontroller/slider");
const express = require("express");
const  router = express.Router();

const multer = require("multer");

var storage = multer.diskStorage({
    destination: function (req, file, cb) {
      if (file.fieldname === "sliderimage") {
        cb(null, "public/slider");
      } else { 
        cb(null, "public/slider");
      }     
    },
    filename: function (req, file, cb) {
      cb(null, Date.now() + "_" + file.originalname);
    },
  });
  
const upload = multer({ storage: storage });

router.post("/addslider", upload.single("sliderimg"), sliderController.postslider);
router.get("/getslider", sliderController.getslider);
router.post("/deleteslider/:id", sliderController.deleteslider);

module.exports  = router;