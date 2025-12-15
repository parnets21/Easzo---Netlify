const mongoose = require("mongoose");
require("dotenv").config();

// Import Specialization Model
const specializationModel = require("../models/adminmodels/specialization");

// MongoDB Connection String
const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://shitalpatil4801:shitalpatil4801@cluster0.wcw9ml3.mongodb.net/journalStudio?retryWrites=true&w=majority&appName=Cluster0";

async function fixSpecializationImages() {
  try {
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Connected to MongoDB");

    // Use an existing image or a placeholder
    // Since we have 1711775416607_images.png in the images folder, we'll use that as default
    const defaultImage = "1711775416607_images.png";

    // Update all Home specializations to use the default image
    const homeSpecializations = await specializationModel.find({
      consultationmode: { $in: ["Home"] }
    });

    for (const spec of homeSpecializations) {
      // Only update if image doesn't exist or is a placeholder name
      if (!spec.img || spec.img.includes("general_medicine") || spec.img.includes("cardiology") || 
          spec.img.includes("pediatrics") || spec.img.includes("general_vet") || 
          spec.img.includes("pet_surgery") || spec.img.includes("general_nursing")) {
        spec.img = defaultImage;
        await spec.save();
        console.log(`Updated: ${spec.specialization} - image set to ${defaultImage}`);
      }
    }

    console.log("\n✅ All specialization images fixed!");

    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  } catch (error) {
    console.error("Error fixing images:", error);
    await mongoose.disconnect();
    process.exit(1);
  }
}

fixSpecializationImages();

