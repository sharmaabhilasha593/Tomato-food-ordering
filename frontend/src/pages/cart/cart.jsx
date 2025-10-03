import { useContext } from "react"
import "./cart.css"
import { StoreContext } from "../../context/storecontext"
import { assets } from "../../assets/frontend_assets/assets"
import { useNavigate } from "react-router-dom"
import { Link } from "react-router-dom"
const Cart = () => {
    const {url,cart,food_list,removefromcart,carttotal}=useContext(StoreContext)
    const navigate=useNavigate();
  return (
    <div className="cart">
      <div className="cartitemslist">
        <div className="cartitemstitle">
            <p>Items</p>
            <p>Title</p>
            <p>Price</p>
            <p>Quantity</p>
            <p>Total</p>
            <p>Remove</p>
        </div>
        <br />
        <hr />
        {food_list.map((item,ind)=>{
            if(cart[item._id]>0){
                return (
                    <div key={item._id}>
                    <div  className="cartitemstitle cartitems" >
                        <img src={url+"/images/"+item.image} alt="" />
                        <p>{item.name}</p>
                        <p>{item.price}</p>
                        <p>{cart[item._id]}</p>
                        <p>₹{item.price*cart[item._id]}</p>
                        <p onClick={()=>removefromcart(item._id)} className="cross">⛔</p>
                    </div>
                    <hr />
                    </div>
                )
            }
        })}
      </div>
      <div className="cartbottom">
        <div className="carttotal">
            <h2>Cart Totals</h2>
            <div>
                    <div className="carttotaldetails">
                    <p>Subtotal</p>
                    <p>₹{carttotal}</p>
                </div>
                <hr />
                <div className="carttotaldetails">
                    <p>Delivery Fee</p>
                    <p>₹{carttotal===0?0:5}</p>
                </div>
                <hr />
                <div className="carttotaldetails">
                    <b>Subtotal</b>
                    <b>₹{carttotal===0?0:5+carttotal}</b>
                </div>
            </div>
        <button onClick={()=>navigate('/order')}>PROCEED TO CHECKOUT</button>
        {/* <Link to="/order"><button>PROCEED TO CHECKOUT</button></Link> */}
        </div>
        <div className="cartpromocode">
            <div>
                <p>If you have a promo code ,Enter it here</p>
                <div className="cartpromocodeinput">
                    <input type="text" placeholder="promo code" />
                    <button>Submit</button> 
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
