import mongoose from "mongoose"
import { Schema } from "mongoose"

const foodSchema=new Schema({
    name:{
        type:String,
        required:true
    },
    desc:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    image:{
        type:String,
        required:true
    },
    category:{
        type:String,
        required:true
    }

})

// to avoid model overwrite issue 
// This line checks:
// If the model food already exists → use it (mongoose.models.food)
// If it doesn’t exist → create it with mongoose.model("food", foodSchema)
// Why use it:
// Prevents “Cannot overwrite food model once compiled” errors.

const foodmodel=mongoose.models.food || mongoose.model("food",foodSchema)
export default foodmodel