import mongoose from "mongoose";

export const connectDB = async ()=>{
    try{
   await mongoose.connect(process.env.MONGO_URL)
   console.log("MOONOGODB CONNECT SUCCESSFULLY")
    }catch{
        console.log("ERROR CONNECTING  SUCCESSFULLY",Error)
        process.exit(1)
    }
}