import express from "express";
import { createproduct, deleteproduct, getAllproducts, getproductById, updateproduct } from "../controllers/productcontroller.js";

const productRouter =express.Router()

productRouter.get("/",getAllproducts) 

productRouter.get("/:productId",getproductById)

productRouter.post("/",createproduct) 

productRouter.delete("/:productId",deleteproduct)

productRouter.put("/:productId",updateproduct)

export default productRouter
