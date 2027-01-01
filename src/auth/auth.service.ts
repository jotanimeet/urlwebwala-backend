import Admin from "../models/Admin.model.ts";
import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"


export  const loginAdmin = async(email:string, password:string)=>
{

    // find admin by email;
    const admin = await Admin.findOne({email});
    
    if(!admin){
        throw new Error("Invalid email or password");
    }

    const isPasswordMatch = await bcrypt.compare(
        password,
        admin.password
    )

    if (!isPasswordMatch){
        throw new Error("Invalid email or password");
    }

    const token = jwt.sign(
    {
        id: admin._id,
        email: admin.email,
        role: admin.role,

    },process.env.JWT_SECRET as string,
    {
      expiresIn: "1d",
    })

    return {
    token,
        admin:
        {
            id: admin._id,
            name: admin.name,
            email: admin.email,
            role: admin.role,
        },

    }

}
