const mongoose = require("mongoose");

const CitySchema = mongoose.Schema(
  {
    statename: {
      type: String,
    },
    cityname: {
      type: String,
    },
  },
  { timestraps: true }
);

const cityModel = mongoose.model("city", CitySchema);
module.exports = cityModel;
