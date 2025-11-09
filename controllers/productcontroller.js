import Product from "../models/product.js";
import { isadmin } from "./usercontroller.js";

export function createproduct(req,res){
   
    if(! isadmin(req)){

       res.status(403).json({
            message : "Forbidden"
        })
        return
     } 
        console.log("finish")

    
    const product= new Product(req.body)

    product.save().then(() => {
    res.json({
      message: "User created successfully"
      
    })
}).catch(
    (error)=>{
        res.status(500).json({
            message : "Error creating product",
            error : error.message
        })
    })}
export function getAllproducts(req,res){
    try{
         if(isadmin(req)){
        Product.find().then(
            (product)=>{
                res.json(product)
            }
        ).catch(
    (error)=>{
        res.status(500).json({
            message : "Error creating product",
            error : error.message
        })
    })
    }else{
        Product.find({isAvailable : true}).then(
            (product)=>{
                res.json(product)
     } ).catch(
    (error)=>{
        res.status(500).json({
            message : "Error creating product",
            error : error.message
        })
    })
    }

    }catch(error){
        res.status(500).json({
            message :"error fetching products",
            error: error.message
        })
    }
   

}

export function deleteproduct(req,res){
    if(!isadmin(req)){
        res.status(403).json({
            message : "only admin can delete products "
        })
        return
    }
    const productId=req.params.productId

     Product.deleteOne({productId : productId}).then(
        ()=>{
            res.json({
                message:"product deleted successfuly"
            })
        }
    )
}
export function updateproduct(req,res){
    if(!isadmin(req)){
        res.status(403).json({
            message : "only admin can update products "
        })
        return
    }
    const productId=req.params.productId
    
     Product.updateOne({productId : productId},req.body).then(
        ()=>{
            res.json({
                message:"product update successfuly"
            })
        }
    )
}

export function getproductById(req,res){
const productId=req.params.productId
Product.findOne({productId : productId}).then(
    
        (product)=>{
            if(product==null){
                res.status(404).json({
                    message : "product not found"

                })
            }
            else{
                res.json(product)

                }
            }
).catch(
    (error)=>{
        res.status(500).json({
            message : "Error fetching product",
            error : error.message
        })
    })
}
