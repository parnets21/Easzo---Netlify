const mongoose = require("mongoose");

const HealthtipsSchema = mongoose.Schema(
  {
    img: {
      type: String,
    },
    tips: {
      type: String,
    },
  },
  { timestraps: true }
);

const HealthtipsModel = mongoose.model("Healthtips", HealthtipsSchema);
module.exports = HealthtipsModel;
