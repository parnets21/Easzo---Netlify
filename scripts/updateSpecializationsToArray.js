const mongoose = require("mongoose");
require("dotenv").config();

// Import Specialization Model
const specializationModel = require("../models/adminmodels/specialization");

// MongoDB Connection String
const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://shitalpatil4801:shitalpatil4801@cluster0.wcw9ml3.mongodb.net/journalStudio?retryWrites=true&w=majority&appName=Cluster0";

async function updateSpecializations() {
  try {
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Connected to MongoDB");

    // Find all specializations with string consultationmode and convert to array
    const specializations = await specializationModel.find({});
    
    for (const spec of specializations) {
      // If consultationmode is a string, convert to array
      if (typeof spec.consultationmode === 'string') {
        spec.consultationmode = [spec.consultationmode];
        await spec.save();
        console.log(`Updated: ${spec.specialization} - consultationmode converted to array`);
      } else if (Array.isArray(spec.consultationmode) && spec.consultationmode.length === 0) {
        // If empty array, set default
        spec.consultationmode = ["Home"];
        await spec.save();
        console.log(`Updated: ${spec.specialization} - consultationmode set to ["Home"]`);
      }
    }

    console.log("\n✅ All specializations updated!");

    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  } catch (error) {
    console.error("Error updating specializations:", error);
    await mongoose.disconnect();
    process.exit(1);
  }
}

updateSpecializations();

