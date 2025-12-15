const express = require("express");
const router = express.Router();
const healthtipsController = require("../../controller/admincontroller/healthtips");
const multer = require("multer");

var storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "public/images");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "_" + file.originalname);
  },
});

const upload = multer({ storage: storage });

router.post(
  "/admin/addhealthtips",
  upload.single("img"),
  healthtipsController.addhealthtips
);
router.get(
  "/gethealthtips",
  healthtipsController.gethealthtips
);
router.post(
  "/admin/deletehealthtips/:id",
  healthtipsController.deletehealthtips
);


module.exports = router;
