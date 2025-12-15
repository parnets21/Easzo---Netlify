const mongoose = require("mongoose");

const StateSchema = mongoose.Schema(
  {
    statename: {
      type: String,
    },
  },
  { timestraps: true }
);

const stateModel = mongoose.model("state", StateSchema);
module.exports = stateModel;
