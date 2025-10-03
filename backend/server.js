import express from "express"
import cors from "cors"
import {connectDB} from "./config/db.js"
import foodRouter from "./routes/foodRoute.js"
import userRouter from "./routes/userRoute.js"
import "dotenv/config"
import cartRouter from "./routes/cartRoute.js"
import orderRouter from "./routes/orderRoute.js"
// app config
const app=express()
app.use(express.json())
app.use(express.urlencoded({ extended: true }));
const port=4000

// middleware

app.use(cors())


//DB connection
connectDB();

// api endpoints
app.use("/api/food",foodRouter)  //"/api/food" → any request starting with this path will go through foodRouter.
app.use("/images",express.static("uploads")) //using this any file in uploads folder can be accessed using http://localhost:4000/images/<filename>

// api endpoints for user auth
app.use("/api/user",userRouter)

// api endpoints for cartdata
app.use("/api/cart",cartRouter)

// api endpoint for placeorder
app.use("/api/order",orderRouter)

app.get("/",(req,res)=>{
    res.send("API working")
})

app.listen(port,()=>{
    console.log(`server is running on http://localhost:${port}`)
})

// mongodb+srv://abhilasha_sharma:mongodb123@cluster0.slhb0uz.mongodb.net/?