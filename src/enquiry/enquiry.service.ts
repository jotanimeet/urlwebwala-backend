import Enquiry from "../models/Enquiry.model.ts";

// create Enquiry;
export const createEnquiry = async (enquiryData:any) =>{
    const enquiry = await Enquiry.create(enquiryData)
    return enquiry
}

// create all Enquiry;
export const getallEnquiry = async () => {
    const enquiry = await Enquiry.find().sort()
    return enquiry
}

// get by id
export const getEnquiryById = async (id:string) => {
    const enquiry = await Enquiry.findById(id);
    return enquiry
}

// update status
export const updateEnquiryStatus = async (id:string , update:any) => {
    const enquiry = await Enquiry.findByIdAndUpdate(id,update,{
        new: true,
        runValidator: true
    });
    return enquiry
}

// delete enquiry
export const deleteEnquiry = async (id:string) => {
    const enquiry = await Enquiry.findByIdAndDelete(id);
    return enquiry
}