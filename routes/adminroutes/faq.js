const express = require("express");
const router = express.Router();
const faqController = require("../../controller/admincontroller/faq");

router.post("/admin/addfaq", faqController.postaddfaq);
router.get("/getallfaq", faqController.getallfaq);
router.post("/admin/deletefaq/:id", faqController.postdeletefaq);
router.post("/admin/activefaq/:id", faqController.postactivefaq);
router.post("/admin/inactivefaq/:id", faqController.postinactivefaq);

module.exports = router;