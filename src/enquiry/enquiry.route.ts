import { Router } from "express";
import {
    create,
    getAll,
    getById,
    update,
    remove
} from "./enquiry.controller.ts"

import { validateEnquiry } from "./enquiry.validator.ts";
import { authenticateAdmin } from "../middleware/adminAuth.ts";

const router = Router();

// CREATE BLOG
router.post("/", authenticateAdmin, validateEnquiry, create);

// GET ALL BLOGS
router.get("/",authenticateAdmin, getAll);

// GET BLOG BY ID
router.get("/:id", getById);

// UPDATE BLOG
router.put("/:id", authenticateAdmin, update);

// DELETE BLOG
router.delete("/:id", authenticateAdmin, remove);

export default router;
