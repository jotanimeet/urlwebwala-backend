import type { Request, Response } from "express";
import { createClient } from "./client.service.ts";
import { CloudinaryConfigurationError } from "../utils/uploadToCloudinary.ts";

export const create = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const client = await createClient(req.body, req.file);
        res.status(201).json({
            message: "Client created successfully",
            data: client,
        });
    } catch (error) {
        if (error instanceof CloudinaryConfigurationError) {
            res.status(503).json({
                message: error.message,
            });
            return;
        }

        console.error("Create client error:", error);
        res.status(500).json({
            message: "Unable to create client",
        });
    }
};