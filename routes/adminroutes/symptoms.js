const express = require("express");
const router = express.Router();
const symptomsController = require("../../controller/admincontroller/symptoms");

router.post("/admin/addsymptoms", symptomsController.postaddsymptoms);
router.get("/getallsymptoms", symptomsController.getallsymptoms);
router.post("/getsymptoms", symptomsController.getsymptoms);
router.post("/admin/deletesymptoms/:id", symptomsController.postdeletesymptoms);
router.post("/admin/activesymptoms/:id", symptomsController.postactivesymptoms);
router.post(
  "/admin/inactivesymptoms/:id",
  symptomsController.postinactivesymptoms
);
router.post(
  "/admin/updtesymptoms/:id",
  symptomsController.postupdtesymptoms
);

module.exports = router;
