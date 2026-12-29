import type { NextFunction, Request, Response } from "express";
import Joi from "joi";

export const loginSchema = Joi.object({
    email: Joi.string().trim().lowercase().email().required().messages({
        "any.required": "Email is required",
        "string.empty": "Email is required",
        "string.email": "Enter a valid email address",
    }),
    password: Joi.string().min(7).required().messages({
        "any.required": "Password is required",
        "string.empty": "Password is required",
        "string.min": "Password must be at least 7 characters long",
    }),
});

export const validateLogin = (
    req: Request,
    res: Response,
    next: NextFunction,
): void => {
    const { error, value } = loginSchema.validate(req.body, {
        abortEarly: false,
    });

    if (error) {
        res.status(400).json({
            message: "Invalid login details",
            errors: error.details.map(({ message }) => message),
        });
        return;
    }

    req.body = value;
    next();
};