
import type { NextFunction, Request, Response } from "express";
import Joi from "joi";

export const clientSchema = Joi.object({

    name: Joi.string().trim().max(30).required().messages({
        "any.required": "Company name is required",
        "string.empty": "Company name is required",
        "string.max": "Company name must contain at most 30 characters",
    }),

    industry: Joi.string().trim().allow("").optional(),

    logoUrl: Joi.string().uri().allow("").optional().messages({
        "string.uri": "Enter a valid logo URL",
    }),

    altText: Joi.string().trim().required().messages({
        "any.required": "Alt text is required",
        "string.empty": "Alt text is required",
    }),

    link: Joi.string().trim().uri().required().messages({
        "any.required": "Website link is required",
        "string.empty": "Website link is required",
        "string.uri": "Enter a valid website URL",
    }),

    status: Joi.string()
        .valid("active", "inactive")
        .default("active")
        .messages({
            "any.only": "Status must be active or inactive",
        }),
});

export const validateClient = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {

    const { error, value } = clientSchema.validate(req.body, {
        abortEarly: false,
    });

    if (error) {
        res.status(400).json({
            message: "Invalid client details",
        });
        return;
    }

    const hasLogoUrl = Boolean(value.logoUrl?.trim());
    const hasFile = Boolean(req.file);

    if (hasLogoUrl === hasFile) {
        res.status(400).json({
            message: "Please provide either a logo URL or upload a logo file",
        });
        return;
    }

    req.body = value;
    next();
};
