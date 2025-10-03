import express from "express"
import { registeruser, loginuser } from "../controllers/usercontroller.js"

const userRouter=express.Router() //using this router you can create multiple routes in different files

userRouter.post("/register",registeruser)
userRouter.post("/login",loginuser)

export default userRouter