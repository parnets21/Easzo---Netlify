const express = require("express");
const router = express.Router();
const remediesController = require("../../controller/admincontroller/remedies");

router.post("/admin/addremedies", remediesController.postaddremedies);
router.get("/getallremedies", remediesController.getallremedies);
router.post("/admin/deleteremedies/:id", remediesController.postdeleteremedies);
router.post("/admin/activeremedies/:id", remediesController.postactiveremedies);
router.post("/admin/inactiveremedies/:id", remediesController.postinactiveremedies);

module.exports = router;