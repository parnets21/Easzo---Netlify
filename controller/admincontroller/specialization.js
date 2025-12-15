const specializationModel = require("../../models/adminmodels/specialization");

class Specialization {
  async postaddspecializtion(req, res) {
    let { category, subcategory, specialization, consultationmode } = req.body;
    let file = req.file.filename;
    try {
      let newspecialization = new specializationModel({
        category: category,
        subcategory: subcategory,
        specialization: specialization,
        consultationmode: consultationmode,
        img: file,
      });

      let save = newspecialization.save();

      if (save) {
        return res.json({ success: "specialization added successfully" });
      }
    } catch (error) {
      console.log(error);
    }
  }

  async getallspecialization(req, res) {
    let specialization = await specializationModel.find({ status: true });

    if (specialization) {
      return res.json({ specialization: specialization });
    } else {
      return res.status(403).json({ error: "not able find specialization" });
    }
  }
  async getspecialization(req, res) {
    let { category, subcategory, consultationmode } = req.body;
    try {
      let query = {
        category,
        subcategory,
        status: true,
      };
      
      // MongoDB automatically matches if consultationmode is an array containing the value
      // or if it's a string that matches
      if (consultationmode) {
        query.consultationmode = consultationmode;
      }
      
      let specialization = await specializationModel.find(query);

      if (specialization && specialization.length > 0) {
        return res.json({ specialization: specialization });
      } else {
        return res.json({ specialization: [] }); // Return empty array instead of error
      }
    } catch (error) {
      console.error("Error fetching specialization:", error);
      return res.status(500).json({ error: "Something went wrong", details: error.message });
    }
  }

  async postdeletespecialization(req, res) {
    let id = req.params.id;
    const data = await specializationModel.deleteOne({ _id: id });

    return res.json({ success: "Successfully" });
  }

  async postactivespecialization(req, res) {
    let id = req.params.id;
    try {
      const data = await specializationModel.findOneAndUpdate(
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

  async postinactivespecialization(req, res) {
    let id = req.params.id;
    try {
      const data = await specializationModel.findOneAndUpdate(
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
  
   async postupdatespecializtion(req, res) {
    let id = req.params.id;
    let { category, subcategory, specialization, consultationmode, img } = req.body;
    let file = img ;
    if(req.file){
         file = req.file.filename;
    }
    try {
      let newspecialization = await specializationModel.findOneAndUpdate({_id:id},
      {
        category: category,
        subcategory: subcategory,
        specialization: specialization,
        consultationmode: consultationmode,
        img: file,
      });

      let save = newspecialization.save();

      if (save) {
        return res.json({ success: "specialization added successfully" });
      }
    } catch (error) {
      console.log(error);
    }
  }
}

const specializationController = new Specialization();
module.exports = specializationController;
