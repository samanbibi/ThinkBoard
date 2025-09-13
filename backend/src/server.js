import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";


dotenv.config();
const app=express()
app.use(cors({
    origin: "http://localhost:5173",
}))
// const app=express()
app.use(express.json())
app.use(rateLimiter);

// app.use(cors({
//     origin: "http://localhost:5173",
// }))
const PORT=process.env.PORT ||5001
connectDB();
app.use("/api/notes", notesRoutes)

app.listen(PORT,() =>{
    console.log("sever running successfully on port:",PORT);
  
});