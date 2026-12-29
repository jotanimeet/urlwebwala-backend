import type { Request, Response } from "express";
import { loginAdmin } from "./auth.service.ts";

export const login = async (req: Request, res: Response): Promise<void> => {
    try {
        const result = await loginAdmin(req.body.email, req.body.password);
        res.status(200).json({
            message: "Login successful",
            ...result,
        });
    } catch (error) {
        if (error instanceof Error && error.message === "Invalid email or password") {
            res.status(401).json({ message: error.message });
            return;
        }

        console.error("Admin login failed:", error);
        res.status(500).json({ message: "Unable to log in" });
    }
};