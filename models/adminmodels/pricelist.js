const mongoose = require("mongoose");

const pricelistSchema = new mongoose.Schema({
  category: {
    type: String,
  },
  subcategory: {
    type: String,
  },
  consultationmode: {
    type: String,
  },
  onlineconsultationmode: {
    type: String,
  },
  specialization: {
    type: String,
  },
  price: {
    type: String,
  },
  dctrcommission: {
    type: String,
  },
  easzocommission: {
    type: String,
  },
  razorpaycommission: {
    type: String,
  },
  day: {
    type: String,
  },
  pet: {
    type: String,
  },
  petweight: {
    type: String,
  },
  petmenu: {
    type: String,
  },
  daymode: {
    type: String,
  },
});

const pricelistmodel = mongoose.model("pricelist", pricelistSchema);
module.exports = pricelistmodel;
