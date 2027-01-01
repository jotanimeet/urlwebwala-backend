import type { NextFunction , Request , Response } from "express";
import joi from "joi";

export const blogSchema = joi.object({
    title : joi.string().trim().required().max(30).messages({
        "any.required" : "title is required",
        "string.empty" : "title is required",
        "string.max" : "title must contain at most 30 characters "
    }),
    slug : joi.string().trim().required().messages({
        "any.required" : "slug is required"
    }),
    featuredImage: joi.string().uri().required().messages({ 
    "any.required": "Featured image is required",
    "string.empty": "Featured image is required",
    "string.uri": "Enter a valid image URL"
    }),
    imageAlt: joi.string().trim().allow("").optional(),

    publishedAt: joi.date().optional(),

    shortDescription1: joi.string().trim().required().messages({
        "any.required": "Short description 1 is required",
        "string.empty": "Short description 1 is required",
    }),

    shortDescription2: joi.string().trim().required().messages({
        "any.required": "Short description 2 is required",
        "string.empty": "Short description 2 is required",
    }),

    content: joi.string().required().messages({
        "any.required": "Content is required",
        "string.empty": "Content is required",
    }),

    category: joi.string().trim().required().messages({
        "any.required": "Category is required",
        "string.empty": "Category is required",
    }),

    tags: joi.array().items(joi.string().trim()).default([]),

    relatedBlogs: joi.array().items(
        joi.string().hex().length(24)
    ).default([]),

    status: joi.string().valid("draft", "published").default("draft"),

    isFeatured: joi.boolean().default(false),

    readTime: joi.number().min(0).default(0),

    views: joi.number().min(0).default(0),
});

export const validateBlog = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    
    const { error , value } = blogSchema.validate(req.body ,{
        abortEarly: false,
    });

    if (error) {
        console.log(error)
        res.status(400).json({
            message : "Invalid Blog detail",
            data: error.details
        })
        return;
    }

    req.body = value;
    next();
}