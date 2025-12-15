const mongoose = require("mongoose");

const packageSchema = new mongoose.Schema({
  pet: {
    type: String,
  },
  petweight: {
    type: String,
  },
  petmenu: {
    type: Array,
  },
  packagename: {
    type: String,
  },
  price: {
    type: String,
  },
  employeecommission: {
    type: String,
  },
  easzocommission: {
    type: String,
  },
  razorpaycommission: {
    type: String,
  },
});

const packagemodel = mongoose.model("package", packageSchema);
module.exports = packagemodel;
