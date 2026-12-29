import mongoose from "mongoose"
import dotenv  from "dotenv";
dotenv.config()

const connectDB = async()=>{
    try
    {
        await mongoose.connect(String(process.env.DB_URL));
        console.log(`Database Connected Successfully`)

    }catch(error){
        console.log(`Database failed to connect : ${error}`);
        
    }
}
export default connectDB;