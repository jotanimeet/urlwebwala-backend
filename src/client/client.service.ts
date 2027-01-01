import Client from "../models/Client.model.ts";
import uploadToCloudinary from "../utils/uploadToCloudinary.ts";

interface ClientInput {
    name: string;
    industry?: string;
    logoUrl?: string;
    altText: string;
    link: string;
    status?: "active" | "inactive";
}

export const createClient = async (
    clientData: ClientInput,
    file?: Express.Multer.File
) => {
    let logoUrl = clientData.logoUrl;

    if (file) {
        const uploadResult = await uploadToCloudinary(file);
        logoUrl = uploadResult.secure_url;
    }

    const client = await Client.create({
        ...clientData,
        logoUrl,
    });

    return client;
};