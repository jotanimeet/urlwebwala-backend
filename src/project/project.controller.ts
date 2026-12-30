import type { Request , Response , NextFunction } from "express";
import Joi from "joi";
import Project from "../models/project.model.ts";
import { Schema } from "mongoose";

const  projectSchema = Joi.object({
    title : Joi.string().trim().required(),

    slug : Joi.string().trim().lowercase().optional(),

    projectName : Joi.string().trim().required(),

    featuredImage : Joi.string().trim().required(),

    imageAlt : Joi.string().allow("").required(),

    description : Joi.string().trim().required(),

    category : Joi.string().trim().required(),

    service : Joi.array().items(Joi.string().trim()).default([]),

    location: Joi.string().trim().required(),

    status :Joi.string().valid("completed","in-progress","draft","planning","deployed")
    .default("in-progress"),

    socialLinks : Joi.object({
        x: Joi.string().allow("").optional(),
        facebook : Joi.string().allow("").optional(),
        pinterest : Joi.string().allow("").optional(),
        instagram : Joi.string().allow("").optional()
    }).optional(),

    isFeatured : Joi.boolean().default(false)
});

const updateProjectSchema = projectSchema
    .fork(
        [
            "title",
            "projectName",
            "featuredImage",
            "description",
            "category",
            "location",
        ],
        (schema) => schema.optional()
    )
    .min(1);