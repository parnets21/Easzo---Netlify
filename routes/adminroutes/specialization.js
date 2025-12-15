const express = require("express");
const router = express.Router();
const specializationController = require("../../controller/admincontroller/specialization");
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
  "/admin/addspecialization",
  upload.single("img"),
  specializationController.postaddspecializtion
);
router.get(
  "/getallspecialization",
  specializationController.getallspecialization
);
router.post(
  "/admin/deletespecialization/:id",
  specializationController.postdeletespecialization
);
router.post(
  "/admin/activespecialization/:id",
  specializationController.postactivespecialization
);
router.post(
  "/admin/inactivespecialization/:id",
  specializationController.postinactivespecialization
);
router.post("/getspecialization", specializationController.getspecialization);
router.post("/admin/updatespecializtion/:id",  
upload.single("img"), specializationController.postupdatespecializtion);

module.exports = router;
