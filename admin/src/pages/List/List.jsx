import { useEffect,useState } from "react"
import axios from "axios"
import "./List.css"
import {toast, ToastContainer} from "react-toastify"
const List = ({url}) => {
    // store all the database from state variale
    const [list,setlist]=useState([])
    const fetchlist=async()=>{
        const response=await axios.get(`${url}/api/food/list`)
        if(response.data.success){
            setlist(response.data.data)
            // console.log(list)
            console.log(response.data.data)
        }
        else{
            toast.error("Error in fetching food list",{autoClose:1000})
        }
    }
    useEffect(()=>{
        fetchlist()
        
    },[])
    const removefood=async(_id)=>{
        const response=await axios.get(`${url}/api/food/remove/${_id}`);
        if(response.data.success){
            toast.success(response.data.message,{autoClose:1000})
            fetchlist(); // to refresh the list after deleting an item
        }
        else{
            toast.error(response.data.message,{autoClose:1000})
        }
    }
  return (
    
        
        <div className="list add flexcol">
             <ToastContainer/>
            <p>All Food List</p>
            <div className="listtable">
                <div className="listtableformat title">
                    <b>Image</b>
                    <b>Name</b>
                    <b>Category</b>
                    <b>Price</b>
                    <b>Action</b>
                </div>
                {list.map((item)=>{
                    return(
                        <div key={item._id} className="listtableformat">
                            <img src={`${url}/images/`+item.image} alt="" />
                            <p>{item.name}</p>
                            <p>{item.category}</p>
                            <p>${item.price}</p>
                            <p onClick={()=>removefood(item._id)} className="cursor">❌</p>
                        </div>
                    )
                })}
            </div>
        </div>
    
      

  )
}

export default List
