import mongoose, { Schema, Document } from "mongoose";

export interface IClient extends Document {
    name: string;
    industry: string;
    logoUrl: string;
    altText: string;
    link: string;
    status: "active" | "inactive";
}

const clientSchema = new Schema<IClient>(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        industry: {
            type: String,
            default: "",
            trim: true,
        },
        logoUrl: {
            type: String,
            required: true,
        },
        altText: {
            type: String,
            required: true,
            trim: true,
        },
        link: {
            type: String,
            required: true,
            trim: true,
        },
        status: {
            type: String,
            enum: ["active", "inactive"],
            default: "active",
        },
    },
    { timestamps: true }
);

const Client = mongoose.model<IClient>("Client", clientSchema);

export default Client;