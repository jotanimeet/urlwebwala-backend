import { Router } from "express";
import multer from "multer";
import { create } from "./client.controller.ts";
import { validateClient } from "./client.validator.ts";
import { authenticateAdmin } from "../middleware/adminAuth.ts";

const router = Router();
const uploadLogo = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 1,
    },
}).single("logo");

router.post("/", authenticateAdmin, uploadLogo, validateClient, create);

export default router;