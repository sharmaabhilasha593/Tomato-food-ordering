import { useContext, useState } from "react"
import { assets } from "../../assets/frontend_assets/assets"
import "./Fooditem.css"
import { StoreContext } from "../../context/storecontext"


const Fooditem = ({id,name,price,desc,image}) => {
    // const [count,setcount]=useState(0);
    const {cart,setcart,addtocart,removefromcart,url}=useContext(StoreContext);
    console.log("cart",cart)
  return (
    <div className="fooditem">
      <div className="fooditemimgcontainer">
        <img className="fooditemimg" src={url+"/images/"+image} alt="" />
        { 
            !cart[id]?<img className="add" onClick={()=>addtocart(id)} src={assets.add_icon_white} alt=""  />
            : <div className="fooditemcount">
                <img onClick={()=>removefromcart(id)} src={assets.remove_icon_red} alt="" />
                <p>{cart[id]}</p>
                <img onClick={()=>addtocart(id)} src={assets.add_icon_green} alt="" />
            </div>

        }
      </div>
      <div className="fooditeminfo">
        <div className="fooditemrating">
            <p>{name}</p>
            <img src={assets.rating_starts} alt="" />
        </div>
        <p className="fooditemdesc">{desc}</p>
        <p className="fooditemprice">₹ {price}</p>
      </div>
    </div>
  )
}

export default Fooditem
