const express = require("express");
const router = express.Router();
const remediessubcategoryController = require("../../controller/admincontroller/remediessubcategory");

router.post("/admin/addremediessubcategory", remediessubcategoryController.postaddremediessubcategory);
router.get("/getallremediessubcategory", remediessubcategoryController.getallremediessubcategory);
// router.post("/admin/deleteremediessubcategory/:id", remediessubcategoryController.postdeleteremediessubcategory);
// router.post("/admin/activeremediessubcategory/:id", remediessubcategoryController.postactiveremediessubcategory);
// router.post("/admin/inactiveremediessubcategory/:id", remediessubcategoryController.postinactiveremediessubcategory);

module.exports = router;