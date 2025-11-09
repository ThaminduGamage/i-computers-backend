import User from "../models/users.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken";



export function createUser(req, res){
    const data=req.body
    const hashedPassword = bcrypt.hashSync(data.password,10)


    const user = new User({
       email : data.email,
        firstName : data.firstName,
        lastName : data.lastName,
        password : hashedPassword,
        role : data.role,
    });

    user.save()
  .then(() => {
    res.json({
      message: "User created successfully",
      
    });
  })

}

export function loginUser(req,res){
    const email = req.body.email
    const password = req.body.password

   User.find({ email: email }).then((users) => {
  
       if (users[0]== null){
        res.json({
            message: "user not found"
        })
       
    
    }else{
        const user = users[0]

        // if(user.invalidtries >=3){
        //     res.json({
        //         message: "your accuont is temporarily locked due to mulltiple filed login attemps"
        //     })
        //     return
        // }

        const ispasswordcorrect =bcrypt.compareSync(password,user.password)

       

    if(ispasswordcorrect){ 
        const paylord ={
            email : user.email,
            firstName : user.firstName,
            lastName : user.lastName,
            role : user.role,
            isemailverified: user.isemailverified,
            image : user.image
        }

        const token =jwt.sign(paylord,"secretkey96$2025",{
            expiresIn: "150h"
        })
            
        res.json({
            message : "login successfull",
            token : token
        })
    }else{
        
        res.json({
            message:"invalid password"
        })
        
    }
     
    }
})
}

export function isadmin(req){

    if(req.user == null){
        
        
        return false
    } 
    if(req.user.role != "admin"){
        
        
        
        return false
}
        return true
}