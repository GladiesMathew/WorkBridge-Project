
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
require("dotenv").config();

const User = require("./models/User");

const resetAdminPassword = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);

        const adminEmail = "admin@workbridge.com";
        const newPassword = "Admin@12345";

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        const admin = await User.findOneAndUpdate(
            { email: adminEmail },
            {
                name: "WorkBridge Admin",
                password: hashedPassword,
                role: "admin"
            },
            { new: true }
        );

    const checkAdmin = await User.findOne({
    email: adminEmail
});

const passwordMatch = await bcrypt.compare(
    newPassword,
    checkAdmin.password
);

console.log("Admin found:", !!checkAdmin);
console.log("Password verified:", passwordMatch);
console.log("Database:", mongoose.connection.name);

        if (!admin) {
            console.log("Admin account not found!");
        } else {
            console.log("Admin password reset successfully!");
        }

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

resetAdminPassword();
