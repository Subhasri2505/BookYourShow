const User = require("../models/User");
const bcrypt = require("bcryptjs");

const seedAdmin = async () => {
    try {
        const admins = [
            { name: "Admin", email: "admin@gmail.com", password: "admin" },
            { name: "Admin One", email: "admin1@gmail.com", password: "admin" },
            { name: "Admin Two", email: "admin2@gmail.com", password: "admin" }
        ];

        for (const adminData of admins) {
            const adminExists = await User.findOne({ email: adminData.email });

            if (adminExists) {
                console.log(`Admin user ${adminData.email} already exists.`);
                continue;
            }

            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(adminData.password, salt);

            const newAdmin = new User({
                name: adminData.name,
                email: adminData.email,
                password: hashedPassword,
                role: "admin"
            });

            await newAdmin.save();
            console.log(`Admin user ${adminData.email} created successfully`);
        }
    } catch (error) {
        console.error("Error seeding admin users:", error);
    }
};

module.exports = seedAdmin;
