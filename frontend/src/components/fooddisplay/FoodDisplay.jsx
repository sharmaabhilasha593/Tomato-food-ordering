import "./FoodDisplay.css"
import { useContext } from "react"
import { StoreContext } from "../../context/storecontext"
import Fooditem from "../fooditem/Fooditem"
const FoodDisplay = ({cat}) => {
    const {food_list}=useContext(StoreContext)
    console.log(food_list)
  return (
    <div className="fooddisplay" id="fooddisplay">
        <h2>Top dishes near you</h2>
        <div className="fooddisplaylist">
            {
                cat==="All"
                ?food_list.map((item,ind)=>{
                    return <Fooditem key={ind} id={item._id} name={item.name} desc={item.description} price={item.price} image={item.image} />
                })
                :food_list.map((item,ind)=>{
                    return (item.category===cat?
                    <Fooditem key={ind} id={item._id} name={item.name} desc={item.description} price={item.price} image={item.image} />
                    :null)
                })
                
            }
        </div>
    </div>
  )
}

export default FoodDisplay
