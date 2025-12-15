const express = require("express");
const router = express.Router();
const authController = require("../../controller/admincontroller/auth");



router.post("/signup", authController.postSignup);
router.post("/signin", authController.postSignin);
router.get("/signout/:id", authController.getsignout);
router.get("/status/:id", authController.statuscheck);
router.post("/sendmail", authController.postmail);
router.post("/changepassword", authController.changePassword);

module.exports = router;