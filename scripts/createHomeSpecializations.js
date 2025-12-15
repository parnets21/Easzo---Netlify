const mongoose = require("mongoose");
require("dotenv").config();

// Import Specialization Model
const specializationModel = require("../models/adminmodels/specialization");

// MongoDB Connection String
const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://shitalpatil4801:shitalpatil4801@cluster0.wcw9ml3.mongodb.net/journalStudio?retryWrites=true&w=majority&appName=Cluster0";

async function createHomeSpecializations() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Connected to MongoDB");

    // Specializations for Home consultation mode
    const specializations = [
      {
        category: "Human Care",
        subcategory: "Doctor",
        specialization: "General Medicine",
        consultationmode: ["Home"],
        img: "general_medicine.jpg",
        status: true,
      },
      {
        category: "Human Care",
        subcategory: "Doctor",
        specialization: "Cardiology",
        consultationmode: ["Home"],
        img: "cardiology.jpg",
        status: true,
      },
      {
        category: "Human Care",
        subcategory: "Doctor",
        specialization: "Pediatrics",
        consultationmode: ["Home"],
        img: "pediatrics.jpg",
        status: true,
      },
      {
        category: "Pet Care",
        subcategory: "Veterinary",
        specialization: "General Veterinary",
        consultationmode: ["Home"],
        img: "general_vet.jpg",
        status: true,
      },
      {
        category: "Pet Care",
        subcategory: "Veterinary",
        specialization: "Pet Surgery",
        consultationmode: ["Home"],
        img: "pet_surgery.jpg",
        status: true,
      },
      {
        category: "Human Care",
        subcategory: "Nurse",
        specialization: "General Nursing",
        consultationmode: ["Home"],
        img: "general_nursing.jpg",
        status: true,
      },
    ];

    for (const specData of specializations) {
      const existingSpec = await specializationModel.findOne({
        category: specData.category,
        subcategory: specData.subcategory,
        specialization: specData.specialization,
        consultationmode: specData.consultationmode,
      });

      if (existingSpec) {
        console.log(`Specialization already exists: ${specData.specialization}`);
        // Update status to active
        existingSpec.status = true;
        await existingSpec.save();
      } else {
        const newSpec = new specializationModel(specData);
        const savedSpec = await newSpec.save();
        console.log(`Created: ${savedSpec.specialization} (${savedSpec.category} - ${savedSpec.subcategory} - ${savedSpec.consultationmode})`);
      }
    }

    console.log("\n✅ All home specializations created/updated successfully!");

    // Disconnect
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  } catch (error) {
    console.error("Error creating specializations:", error);
    await mongoose.disconnect();
    process.exit(1);
  }
}

// Run the script
createHomeSpecializations();

