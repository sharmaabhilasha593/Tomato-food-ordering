import express from "express"
import authmiddleware from "../middleware/auth.js"
import { placeorder } from "../controllers/ordercontroller.js"
 

const orderRouter=express.Router() //using this router you can create multiple routes in different files


orderRouter.post("/place",authmiddleware,placeorder)

export default orderRouter
