const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

// Import Doctor Model
const doctorModel = require("../models/doctormodels/doctors");

// MongoDB Connection String
const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://shitalpatil4801:shitalpatil4801@cluster0.wcw9ml3.mongodb.net/journalStudio?retryWrites=true&w=majority&appName=Cluster0";

async function createHomeDoctors() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Connected to MongoDB");

    // Hash password
    const hashedPassword = bcrypt.hashSync("TestDoctor123", 10);

    // Create Home Doctor for Human Care
    const homeDoctor1 = {
      name: "Dr. Home Care Specialist",
      email: "homedoctor1@easzo.com",
      password: hashedPassword,
      phoneNumber: 9876543211,
      category: "Human Care",
      profession: "Doctor",
      specialisation: "General Medicine",
      consultationmode: "Home",
      consultationtype: "Home Visit",
      gender: "Male",
      address: "456 Home Care Street",
      state: "Maharashtra",
      city: "Mumbai",
      qualification: "MBBS, MD",
      experience: "8 years",
      workplace: "Home Care Clinic",
      approvestatus: "approved",
      status: "online",
      profileimage: "default_profile.jpg",
      proof: "default_proof.jpg",
      certificate: "default_certificate.jpg",
      licenseno: "HOME123456",
      regno: "REGHOME123",
      prooftype: "Aadhar",
      language: "English, Hindi",
      fees: 800,
      homefee: 800,
    };

    // Create Home Doctor for Pet Care
    const homeDoctor2 = {
      name: "Dr. Pet Home Veterinarian",
      email: "pethomedoctor@easzo.com",
      password: hashedPassword,
      phoneNumber: 9876543212,
      category: "Pet Care",
      profession: "Veterinary",
      specialisation: "General Veterinary",
      consultationmode: "Home",
      consultationtype: "Home Visit",
      gender: "Female",
      address: "789 Pet Care Avenue",
      state: "Maharashtra",
      city: "Mumbai",
      qualification: "BVSc, MVSc",
      experience: "6 years",
      workplace: "Pet Home Care Clinic",
      approvestatus: "approved",
      status: "online",
      profileimage: "default_profile.jpg",
      proof: "default_proof.jpg",
      certificate: "default_certificate.jpg",
      licenseno: "PETHOME123",
      regno: "REGPET123",
      prooftype: "Aadhar",
      language: "English, Hindi",
      fees: 600,
      homefee: 600,
    };

    // Create Nurse for Human Care
    const nurse1 = {
      name: "Nurse Home Care",
      email: "nursehome@easzo.com",
      password: hashedPassword,
      phoneNumber: 9876543213,
      category: "Human Care",
      profession: "Nurse",
      specialisation: "General Nursing",
      consultationmode: "Home",
      consultationtype: "Home Visit",
      gender: "Female",
      address: "321 Nursing Street",
      state: "Maharashtra",
      city: "Mumbai",
      qualification: "BSc Nursing",
      experience: "5 years",
      workplace: "Home Nursing Services",
      approvestatus: "approved",
      status: "online",
      profileimage: "default_profile.jpg",
      proof: "default_proof.jpg",
      certificate: "default_certificate.jpg",
      licenseno: "NURSE123",
      regno: "REGNURSE123",
      prooftype: "Aadhar",
      language: "English, Hindi",
      fees: 400,
      homefee: 400,
    };

    const doctors = [homeDoctor1, homeDoctor2, nurse1];

    for (const doctorData of doctors) {
      const existingDoctor = await doctorModel.findOne({ 
        email: doctorData.email 
      });

      if (existingDoctor) {
        console.log(`Doctor ${doctorData.email} already exists. Updating...`);
        existingDoctor.approvestatus = "approved";
        existingDoctor.status = "online";
        await existingDoctor.save();
        console.log(`Updated: ${doctorData.name}`);
      } else {
        const newDoctor = new doctorModel(doctorData);
        const savedDoctor = await newDoctor.save();
        console.log(`Created: ${savedDoctor.name} (${savedDoctor.email})`);
      }
    }

    console.log("\n✅ All home doctors created/updated successfully!");

    // Disconnect
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  } catch (error) {
    console.error("Error creating home doctors:", error);
    await mongoose.disconnect();
    process.exit(1);
  }
}

// Run the script
createHomeDoctors();

