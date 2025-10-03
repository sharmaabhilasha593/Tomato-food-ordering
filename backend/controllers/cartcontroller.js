import usermodel from "../models/usermodel.js"

// add items to usercart
export const addtocart=async(req,res)=>{

    try{
        // we have written req.user.userid not req.body._id because auth.js middleware mein hmne req.user.userid=token_decode._id likha tha
        let userdata=await usermodel.findOne({_id:req.user.userid})
        let cartData=await userdata.cartData
        if(!cartData[req.body.itemId]){
            cartData[req.body.itemId]=1
        }
        else{
            cartData[req.body.itemId]+=1;
        }
        // now update the cart with this new cart data
        await usermodel.findByIdAndUpdate(req.user.userid,{cartData:cartData})
        res.json({success:true,message:"Added to cart"})
    }
    catch(error){
        res.json({success:false,message:"Error in adding to cart"})
    }
}


// remove items form usercart

export const removefromcart=async(req,res)=>{
    const itemId=req.body.itemId;
    try{
        let userdata=await usermodel.findOne({_id:req.user.userid})
        let cartData=await userdata.cartData;
        if(cartData[itemId]>0){
            cartData[itemId]-=1;
        }
        await usermodel.findOneAndUpdate({_id:req.user.userid},{cartData:cartData})
        res.json({success:true,message:"Item removed successfully"})
    }
    catch(error){
        console.error("Error removing item:", error);
        res.json({success:false,message:"Error in removing"})
    }
}



// fetch user cart data
export const getcart=async(req,res)=>{
    try{
        let userdata=await usermodel.findById(req.user.userid)
        let cartData=await userdata.cartData
       
        res.json({success:true,data:cartData})
    }
    catch(error){
        console.log(error.message)
        res.json({success:false,message:"Error in fetching cart"})
    }
}




