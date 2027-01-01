import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import Admin from "../models/Admin.model.ts";

interface AuthenticatedAdmin {
    id: string;
    email: string;
    role: "admin";
}

declare global {
    namespace Express {
        interface Request {
            user?: AuthenticatedAdmin;
        }
    }
}

export const authenticateAdmin = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    const authorization = req.headers.authorization;

    if (!authorization?.startsWith("Bearer ")) {
        res.status(401).json({ message: "Authentication required" });
        return;
    }

    const tokenParts = authorization.split(" ");
    if (tokenParts.length !== 2 || !tokenParts[1]) {
        res.status(401).json({ message: "Invalid authorization header" });
        return;
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
        console.error("JWT_SECRET is not configured");
        res.status(500).json({ message: "Server authentication configuration error" });
        return;
    }

    let payload: JwtPayload;

    try {
        const decoded = jwt.verify(tokenParts[1], secret);
        if (typeof decoded === "string") {
            res.status(401).json({ message: "Invalid token" });
            return;
        } 
        console.log(decoded)
        payload = decoded;
    } catch (error) {
        if (
            error instanceof Error &&
            ["JsonWebTokenError", "TokenExpiredError", "NotBeforeError"].includes(error.name)
        ) {
            res.status(401).json({ message: "Invalid or expired token" });
            return;
        }

        console.error("Token verification failed:", error);
        res.status(401).json({ message: "Unable to authenticate" });
        return;
    }

    if (payload.role !== "admin" || typeof payload.id !== "string") {
        res.status(403).json({ message: "Admin access required" });
        return;
    }

    try {
        const admin = await Admin.findById(payload.id).select("_id name email role");

        if (!admin) {
            res.status(401).json({ message: "Admin account not found" });
            return;
        }

        if (admin.role !== "admin") {
            res.status(403).json({ message: "Admin access required" });
            return;
        }

        req.user = {
            id: admin.id,
            email: admin.email,
            role: "admin",
        };

        next();
    } catch (error) {
        console.error("Admin authentication failed:", error);
        res.status(500).json({ message: "Unable to authenticate admin" });
    }
};
