import express from "express"
import { addFood, listFood, removefood } from "../controllers/foodcontroller.js"
import multer from "multer" //to create the image storage system

const foodRouter=express.Router() //using this router you can create multiple routes in different files
// express.Router() is like a mini express app (but without the server/listen part).
// instead of app.get or app.post, you use foodRouter.get or foodRouter.post.


//image storage
const storage = multer.diskStorage({
    destination:"uploads",
    filename:(req,file,cb)=>{
        console.log(file);
        return cb(null,`${Date.now()}-${file.originalname}`)
    }
})
const upload = multer({ storage: storage })

// adding the above middleware to the route
// Here, upload.single("image") is a middleware provided by Multer that processes a single file upload.
// The string "image" indicates the name of the form field that contains the file to be uploaded.
//http://localhost:4000/api/food/add
foodRouter.post("/add",upload.single("image"),addFood)

// http://localhost:4000/api/food/list
foodRouter.get("/list",listFood)

foodRouter.get("/remove",removefood)
export default foodRouter