import { Router } from "express";
import {
    create,
    getAll,
    getById,
    update,
    remove,
} from "./project.controller.ts"

import {
    validateProject,
    validateProjectUpdate,
}from "./project.validator.ts"
import { authenticateAdmin } from "../middleware/adminAuth.ts";

const router = Router()

//CREATE PROJECT 

router.post("/", authenticateAdmin, validateProject, create)

//GET ALL PROJECT 
router.get("/", authenticateAdmin, getAll)

//GET PROJECT BY ID 
router.get("/:id", getById)

//UPDATE PROJECT
router.put("/:id", authenticateAdmin, validateProjectUpdate, update)

//DELETE PROJECT 
router.delete("/:id", authenticateAdmin, remove)

export default router;