
require("dotenv").config();

const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");

async function testConnection() {
  try {
    console.log("Testing MongoDB connection...");

    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 15000,
    });

    console.log("MongoDB Atlas Connected Successfully!");

    await mongoose.connection.db.admin().ping();

    console.log("MongoDB Ping Successful!");

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("MongoDB Connection Failed:", error);
    process.exit(1);
  }
}

testConnection();
