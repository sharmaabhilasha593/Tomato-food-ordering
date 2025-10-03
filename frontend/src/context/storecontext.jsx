import { createContext, useEffect, useState } from "react";
// import { food_list } from "../assets/frontend_assets/assets";
import axios from "axios"
//This StoreContext object will allow components to provide and consume shared values.
// 👉 Think of it like creating a global storage box 
export const StoreContext =createContext(null)

//This is a custom provider component that wraps part (or all) of your app.
// It holds contextValue, which is the data/functions you want to share. 

export default function StoreContextProvider(props){
    //    const [token,settoken]=useState(null); agr aisa krenge to if i refersh the page the token state becomes null but the token is till available in localstorage mtlb user to loggedin h lekin fir bhi token state null o jaygei on refreshing the page
    const [token,settoken]=useState(localStorage.getItem("token")||"");
    // console.log("token in storecontext",token)
    const url="http://localhost:4000"
    const [food_list,setfood_list]=useState([]);
    const getfoodlist=async()=>{
        try{
            const response=await axios.get(`${url}/api/food/list`);
            if(response.data.success){
                setfood_list(response.data.data)
            }
        }
        catch(error){
            console.error("Error fetching food list:", error);
        }
    }
    useEffect(()=>{
        getfoodlist()
    },[])

    // getting cart data from api
   const [cart,setcart]=useState({});
   const getcart=async()=>{
    const response=await axios.get(url+"/api/cart/get",{headers:{token}});
    setcart(response.data.data);
   }

   useEffect(()=>{
     token?getcart():setcart({})
   },[token])


   const [carttotal,setcarttotal]=useState(0)

   
   const addtocart=async(itemId)=>{
    if(!cart[itemId]){
        setcart(prev=>({...prev,[itemId]:1}))
    }
    else{
        setcart(prev=>({...prev,[itemId]:prev[itemId]+1}))
    }
    if(token){
        await axios.post(url+"/api/cart/add",{itemId},{headers:{token}})
    }
   }

   const removefromcart=async (itemId)=>{
    if(!cart[itemId]){
        return;
    }
    else{
        setcart((prev)=>{
            const updated={...prev,[itemId]:prev[itemId]-1};
            if(updated[itemId]===0) delete updated[itemId];
            return updated;
        })
    }    
    if(token){
        await axios.post(url+"/api/cart/remove",{itemId},{headers:{token}})
    }
   }
//    useEffect(()=>{
//     console.log(cart)
//    },[cart])

   const getcarttotal=()=>{
    let total=0;
    for(const item in cart){ //contains no of items of each type
        let iteminfo=food_list.find((product)=>product._id===item)
        console.log("iteminfo ",iteminfo)
        total+=cart[item]*(iteminfo.price);
    }
     return total;
    }
    useEffect(() => {
     setcarttotal(getcarttotal());
    }, [cart]); // update carttotal whenever cart changes


    const contextValue={
        food_list,
        cart,
        setcart,
        addtocart,
        removefromcart,
        carttotal,
        url,
        token,
        settoken
    }
    return (
// StoreContext.Provider → makes the value available to any component inside it
// {props.children} → means whatever you wrap inside <StoreContextProvider> ... </StoreContextProvider> will get access.
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    )
}