const stateModel = require("../../models/adminmodels/state");

class State {
  async addstate(req, res) {
    let { statename } = req.body;

    let addstate = new stateModel({
      statename: statename,
    });

    addstate.save().then((data) => {
      return res.json({ state: data });
    });
  }

  async getstate(req, res) {
    let state = await stateModel.find({});

    if (state) {
      return res.json({ state: state });
    }
  }

  async getcountrystate(req, res) {
    let { countryname } = req.body;
    let state = await stateModel.find({ countryname: countryname });

    if (state) {
      return res.json({ state: state });
    }
  }

  async deletestate(req, res) {
    let id = req.params.id;
    const state = await stateModel.deleteOne({ _id: id });
    if (state) {
      res.json({ sucess: "state name deleted " });
    }
  }
}

const StateController = new State();
module.exports = StateController;
