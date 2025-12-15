const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

// Import Doctor Model
const doctorModel = require("../models/doctormodels/doctors");

// MongoDB Connection String
const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://shitalpatil4801:shitalpatil4801@cluster0.wcw9ml3.mongodb.net/journalStudio?retryWrites=true&w=majority&appName=Cluster0";

async function createTestDoctor() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Connected to MongoDB");

    // Check if doctor already exists
    const existingDoctor = await doctorModel.findOne({ 
      email: "testdoctor@easzo.com" 
    });

    if (existingDoctor) {
      console.log("Doctor already exists. Updating to approved status...");
      existingDoctor.approvestatus = "approved";
      existingDoctor.status = "online";
      await existingDoctor.save();
      console.log("Doctor updated successfully!");
      console.log("Doctor ID:", existingDoctor._id);
      await mongoose.disconnect();
      return;
    }

    // Hash password
    const hashedPassword = bcrypt.hashSync("TestDoctor123", 10);

    // Create test doctor
    const testDoctor = new doctorModel({
      name: "Dr. Test Doctor",
      email: "testdoctor@easzo.com",
      password: hashedPassword,
      phoneNumber: 9876543210,
      category: "Human Care",
      profession: "Doctor",
      specialisation: "General Medicine",
      consultationmode: "Online",
      consultationtype: "Audio,Video,Chat",
      gender: "Male",
      address: "123 Test Street",
      state: "Maharashtra",
      city: "Mumbai",
      qualification: "MBBS, MD",
      experience: "5 years",
      workplace: "Test Hospital",
      approvestatus: "approved",
      status: "online",
      profileimage: "default_profile.jpg",
      proof: "default_proof.jpg",
      certificate: "default_certificate.jpg",
      licenseno: "TEST123456",
      regno: "REG123456",
      prooftype: "Aadhar",
      language: "English, Hindi",
      fees: 500,
      audiofee: 400,
      videofee: 600,
      chatfee: 300,
    });

    // Save doctor
    const savedDoctor = await testDoctor.save();
    console.log("Test doctor created successfully!");
    console.log("Doctor ID:", savedDoctor._id);
    console.log("Email:", savedDoctor.email);
    console.log("Password: TestDoctor123");
    console.log("Status: Approved and Online");

    // Disconnect
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  } catch (error) {
    console.error("Error creating test doctor:", error);
    await mongoose.disconnect();
    process.exit(1);
  }
}

// Run the script
createTestDoctor();

