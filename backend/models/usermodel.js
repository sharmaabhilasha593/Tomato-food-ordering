import mongoose from "mongoose"

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    cartData:{
        type:Object,
        default:{}
    }

},{minimize:false})
// Schema Option: { minimize: false }
// By default, Mongoose removes empty objects from documents.
// minimize: false → tells Mongoose not to remove empty objects.
// So even if cartData is {}, it will be saved in MongoDB.

const usermodel=mongoose.models.user || mongoose.model("user",userSchema) 
export default usermodel

// mongoose.models.user checks if the model 'user' already exists.