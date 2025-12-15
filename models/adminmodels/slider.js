const mongoose = require("mongoose");

const sliderSchema = mongoose.Schema(
  {
    sliderimg: {
        type: "String"
    }
  },
   {timeStrap: true}
);

const sliderModel = new mongoose.model("slider", sliderSchema);
module.exports = sliderModel;