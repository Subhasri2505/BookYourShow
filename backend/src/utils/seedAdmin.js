const User = require("../models/User");
const bcrypt = require("bcryptjs");

const seedAdmin = async () => {
    try {
        const adminEmail = "admin@gmail.com";
        const adminExists = await User.findOne({ email: adminEmail });

        if (adminExists) {
            console.log("Admin user already exists.");
            return;
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash("admin", salt);

        const newAdmin = new User({
            name: "Admin",
            email: adminEmail,
            password: hashedPassword,
            role: "admin"
        });

        await newAdmin.save();
        console.log("Default Admin user created successfully");
    } catch (error) {
        console.error("Error seeding admin user:", error);
    }
};

module.exports = seedAdmin;
