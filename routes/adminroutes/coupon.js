const express = require("express");
const router = express.Router();
const couponController = require("../../controller/admincontroller/coupon");

router.post("/admin/addcoupon", couponController.postaddcoupon);
router.get("/getallcoupon", couponController.getallcoupon);
router.post("/admin/deletecoupon/:id", couponController.postdeletecoupon);
router.post("/admin/activecoupon/:id", couponController.postactivecoupon);
router.post("/admin/inactivecoupon/:id", couponController.postinactivecoupon);

module.exports = router;