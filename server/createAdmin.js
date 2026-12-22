
require("dotenv").config({
  path: require("path").join(__dirname, ".env")
});

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const adminEmail = "admin@shesupport.com";
    const adminPassword = "Admin@12345";

    const existingUser = await User.findOne({
      email: adminEmail
    });

    if (existingUser) {
      existingUser.role = "admin";
      await existingUser.save();

      console.log("Existing user promoted to Admin!");
    } else {
      const hashedPassword = await bcrypt.hash(adminPassword, 10);

      await User.create({
        name: "SheSupport Admin",
        email: adminEmail,
        password: hashedPassword,
        role: "admin"
      });

      console.log("Admin account created successfully!");
    }

    console.log("Admin Email:", adminEmail);
    console.log("Admin Password:", adminPassword);

  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();
