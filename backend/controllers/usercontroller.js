import usermodel from "../models/usermodel.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import validator from "validator"

//login user
export const loginuser=async(req,res)=>{
    const {email,password}=req.body
    try{
        const user=await usermodel.findOne({email:email})
        // check if user exists
        if(!user){
            res.json({success:false,message:"User not found"})
        }
        // if user exists then compare the password
        const ismatch=await bcrypt.compare(password,user.password)
        if(!ismatch){
            return res.json({success:false,message:"Invalid password"})
        }
        // if password matches then create a token and send to user
        const token=createToken(user._id)
        res.json({success:true,token:token,message:"User logged in"})
    }
    catch(error){
        console.log(error.message)
        res.json({success:false,message:"Error in logging in"})
    }

}

 const createToken=(_id)=>{
    return jwt.sign({_id},process.env.JWT_SECRET)
 }
//register user
export const registeruser=async(req,res)=>{
    const {name,email,password}=req.body
    try{
        // check if user already exists
        const exists=await usermodel.findOne({email:email})
        if(exists){
            return res.json({success:false,message:"User already exists"})
        }
        else{
            // validate email and password
            if(!validator.isEmail(email)){ //if not valid email
                return res.json({success:false,message:"Invalid email"})
            }
            if(password.length<6){
                return res.json({success:false,message:"Password must be at least 6 characters"})
            }

            // hash password using bcryptjs
            const hash=await bcrypt.hash(password,10);
            const newuser = new usermodel({
                name:name,
                password:hash,
                email:email
            })

            const user=await newuser.save()

            // we will create a token using jwt and send that to user as repsonse
            const token=createToken(user._id)
            res.json({success:true,token:token,message:"User registered"})
        }

    }
    catch(error){
        console.log(error.message)
        res.json({success:false,message:"Error in registering user"})
    }
}


