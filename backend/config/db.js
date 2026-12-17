
// const dns = require("dns");

// // Use Google DNS for MongoDB SRV lookup
// dns.setServers(["8.8.8.8", "8.8.4.4"]);

// const mongoose = require("mongoose");

// const connectDB = async () => {
//   try {
//     const mongoURI = process.env.MONGO_URI;

//     if (!mongoURI) {
//       throw new Error("MONGO_URI is missing in .env");
//     }

//     console.log("Connecting to MongoDB Atlas...");

//     await mongoose.connect(mongoURI, {
//       serverSelectionTimeoutMS: 15000,
//     });

//     console.log("MongoDB Atlas Connected Successfully!");

//   } catch (error) {
//     console.error("MongoDB Connection Failed:", error.message);
//     throw error;
//   }
// };

// module.exports = connectDB;


const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI;

    if (!mongoURI) {
      throw new Error("MONGO_URI is missing in .env");
    }

    console.log("Connecting to MongoDB Atlas...");

    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 15000,
    });

    console.log("MongoDB Atlas Connected Successfully!");
    console.log("Database:", mongoose.connection.name);
  } catch (error) {
    console.error("MongoDB Connection Failed:", error.message);
    throw error;
  }
};

module.exports = connectDB;