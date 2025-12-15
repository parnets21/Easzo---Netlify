const symptomsModel = require("../../models/adminmodels/symptoms");

class symptoms {
  async postaddsymptoms(req, res) {
    let { category, subcategory, specialization, consultationmode, symptoms } =
      req.body;

    try {
      let newsymptoms = new symptomsModel({
        symptoms: symptoms,
        category: category,
        subcategory: subcategory,
        specialization: specialization,
        consultationmode: consultationmode,
      });

      let save = newsymptoms.save();

      if (save) {
        return res.json({ success: "symptoms added successfully" });
      }
    } catch (error) {
      console.log(error);
    }
  }

  async getallsymptoms(req, res) {
    let symptoms = await symptomsModel.find({ status: true });

    if (symptoms) {
      return res.json({ symptoms: symptoms });
    } else {
      return res.status(403).json({ error: "not able find symptoms" });
    }
  }

  async getsymptoms(req, res) {
    let { category, subcategory, specialization, consultationmode } = req.body;
    let symptom = await symptomsModel.find({
      category,
      subcategory,
      specialization,
      consultationmode,
    });

    if (symptom) {
      return res.json({ symptom: symptom });
    } else {
      return res.status(403).json({ error: "not able find symptoms" });
    }
  }

  async postdeletesymptoms(req, res) {
    let id = req.params.id;
    const data = await symptomsModel.deleteOne({ _id: id });

    return res.json({ success: "Successfully" });
  }

  async postactivesymptoms(req, res) {
    let id = req.params.id;
    try {
      const data = await symptomsModel.findOneAndUpdate(
        { _id: id },
        { status: true }
      );
      if (!data) {
        return res.status(403).json({
          error: "Cannot able to find ",
        });
      } else {
        return res.json({ success: "Active Successful" });
      }
    } catch (err) {
      console.log(err);
    }
  }

  async postinactivesymptoms(req, res) {
    let id = req.params.id;
    try {
      const data = await symptomsModel.findOneAndUpdate(
        { _id: id },
        { status: false }
      );
      if (!data) {
        return res.status(403).json({
          error: "Cannot able to find ",
        });
      } else {
        return res.json({ success: "Inactive Successful" });
      }
    } catch (err) {
      console.log(err);
    }
  }
  
   async postupdtesymptoms(req, res) {
       let id = req.params.id;
    let { category, subcategory, specialization, consultationmode, symptoms } =
      req.body;

    try {
      let newsymptoms = await symptomsModel.findOneAndUpdate(
         {_id: id},{
        symptoms: symptoms,
        category: category,
        subcategory: subcategory,
        specialization: specialization,
        consultationmode: consultationmode,
      });

      let save = newsymptoms.save();

      if (save) {
        return res.json({ success: "symptoms added successfully" });
      }
    } catch (error) {
      console.log(error);
    }
  }
  
}

const symptomsController = new symptoms();
module.exports = symptomsController;
