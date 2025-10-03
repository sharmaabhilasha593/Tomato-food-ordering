// to perform operations in database
import foodmodel from "../models/foodmodel.js";

import fs from "fs"

//add food item

export const addFood=async(req,res)=>{
    let image_filename=`${req.file.filename}`
    // create a new food item using the foodmodel 
    const food=new foodmodel({
        name:req.body.name,
        desc:req.body.desc,
        price:req.body.price,
        image:image_filename,
        category:req.body.category
    })
    try{
        // save to database
        await food.save();
        res.json({success:true,message:"Food item added"})
    }
    catch(error){
        console.log(error.message)
        res.json({success:false,message:"Error in adding food item"})
    }
}
// instead of above code you can also use await foodmodel.create({....}) but try to use teh above codeas it gives more flexibility

//all food list
export const listFood=async(req,res)=>{
    try {
        const foods=await foodmodel.find({})
        console.log("foods",foods)
        res.json({success:true,data:foods})
    } catch (error) {
        console.log(error.message)
        res.json({success:false,message:"Error in fetching food items"})
        
    }
}

// to delete a food item (not used in frontend but useful for admin panel)
// export const removefood=async(req,res)=>{
//     try{
//         const food=await foodmodel.findById(req.body._id);
//         fs.unlink(`uploads/${food.image}`,(err)=>{
//             console.log(err);
//         })
//         await foodmodel.findByIdAndDelete(req.body._id);
//         res.json({success:true,message:"Food item removed"})
//     }   
//     catch(error){
//         console.log(error.message)
//         res.json({success:false,message:"Error in deleting food item"})
//     }
// }
export const removefood=async(req,res)=>{
    try{
        const food=await foodmodel.findById(req.body._id);
        fs.unlink(`uploads/${food.image}`,(err)=>{
            console.log(err);
        })
        await foodmodel.findByIdAndDelete(req.body._id);
        res.json({success:true,message:"Food item removed"})
    }   
    catch(error){
        console.log(error.message)
        res.json({success:false,message:"Error in deleting food item"})
    }
}