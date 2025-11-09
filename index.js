import express from "express";
import mongoose from "mongoose";

import userRouter from "./routes/userRoutes.js";
import jwt from "jsonwebtoken";
import productRouter from "./routes/productrouter.js";


const mongoURI = "mongodb+srv://admin123:admin123@cluster0.oqa8wkh.mongodb.net/?appName=Cluster0";

mongoose.connect(mongoURI)
  .then(() => {
    console.log("Connected to MongoDB cluster");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

const app = express();


app.use(express.json());

app.use(
  (req,res,next)=>{
   const AuthorizationHeader =req.header("Authorization")
   
   if(AuthorizationHeader != null){
     const token = AuthorizationHeader.replace("Bearer ", "")
     console.log(token)

     jwt.verify(token,"secretkey96$2025",
      (error,content)=>{
        if(content==null){
          console.log("invalied token")
          res.json({
            message : "invalied token"
          })

          
        }else{
          console.log(content)
          req.user = content
          next()
        }
     })

   } else{
    next()
   }
    
  }
);



app.use("/users",userRouter)
app.use("/products",productRouter)

app.listen(3000, () => {
  console.log(" Server is running on http://localhost:3000");
});
