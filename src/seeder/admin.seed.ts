import dotenv from "dotenv";
import { fileURLToPath } from "node:url";
import bcrypt from "bcryptjs";
import Admin from "../models/Admin.model.ts";
import connectDB from "../config/db.config.ts";

dotenv.config({ path: fileURLToPath(new URL("../../.env", import.meta.url)) });

const seedAdmin = async () => {
    try {
        const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
        const adminPassword = process.env.ADMIN_PASSWORD;

        console.log(adminEmail)
        console.log(adminPassword)
            await connectDB();
        
        if (!adminEmail || !adminPassword) {
            throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD must be configured");
        }

        const existingAdmin = await Admin.findOne({ email: adminEmail });

        if (existingAdmin) {
            console.log("Admin user already exists");
            return;
        }

        const hashedPassword = await bcrypt.hash(adminPassword, 10);

        await Admin.create({
            name: "Admin",
            email: adminEmail,
            password: hashedPassword,
            role: "admin",
        });

        console.log("Admin created successfully");
    } catch (error) {
        console.error("Admin seeding failed:", error);
    }
};
seedAdmin();