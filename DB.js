// const mongoose = require("mongoose");
// require("dotenv").config(); // Load environment variables

// const connectDB = mongoose
//   .connect(process.env.DB_STR, {
//     useNewUrlParser: true, useUnifiedTopology: true
//   })
//   .then(() => {
//     console.log("DB Connected..");
//   })
//   .catch((err) => {
//     console.log("DB connection error:", err);
//   });

// module.exports = connectDB;

// DB.js
const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DB_STR);
    console.log("✅ MongoDB Connected...");
  } catch (error) {
    console.error("❌ DB connection error:", error);
    process.exit(1);
  }
};

module.exports = connectDB;



