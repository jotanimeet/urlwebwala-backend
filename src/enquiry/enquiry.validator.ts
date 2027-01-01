import type { NextFunction , Request , Response } from "express";
import joi from "joi";

export const enquirySchema = joi.object({

    name : joi.string().trim().required().max(30).messages({
        "any.string" : "name is required",
        "string.empty" : "name is required",
        "strint.max" : "name at most contain 30 characters"
    }),
    email : joi.string().trim().required().lowercase().messages({
        "any.string" : "email is required",
        "string.empty" : "name is required",
    }),
    subject : joi.string().required().trim().messages({
        "any.string" : "subject is required",
        "string.empty" : "subject is required",
    }),
    phone : joi.string().required().messages({
        "any.string" : "phone number is required",
        "string.empty" : "phone number is required",
    }),
    message : joi.string().required().trim().messages({
        "any.string" : "message is required",
        "string.empty" : "message is required",
    }),
})

export const  validateEnquiry = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {

    const { error , value} = enquirySchema.validate(req.body,{
        abortEarly: false,
    })

        if (error) {
        res.status(400).json({
            message : "Invalid Enquiry detail"
        })
        return;
    }

    req.body = value;
    next();

}