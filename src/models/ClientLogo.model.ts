
import mongoose, { Schema, Document } from "mongoose";

export interface IClientLogo extends Document {
    name: string;
    logoUrl: string;
    altText: string;
    link: string;
    status: "active" | "inactive";
}

const clientLogoSchema = new Schema<IClientLogo>(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },

        logoUrl: {
            type: String,
            required: true,
        },

        altText: {
            type: String,
            default: "",
        },

        link: {
            type: String,
            default: "",
        },

        status: {
            type: String,
            enum: ["active", "inactive"],
            default: "active",
        },
    },
    {
        timestamps: true,
    }
);

const ClientLogo = mongoose.model<IClientLogo>("ClientLogo",clientLogoSchema);
export default ClientLogo;