import { useState } from "react"
import { assets } from "../../assets/assets"
import "./Add.css"
import axios from "axios"
  import React from 'react';

  import { toast, ToastContainer } from 'react-toastify';
const Add = ({url}) => {
    const [data,setdata]=useState({
        name:"",
        desc:"",
        price:"",
        category:"" //default category
    })
    // to preview image
    const [image,setimage]=useState(null)
    const [imagefile,setimagefile]=useState(null)
    const handleimage=(e)=>{
        const file=e.target.files[0];
        // Validate file type (only images allowed)
        if (!file.type.startsWith("image/")) {
            toast.error("Please upload an image file only!",{autoClose:1000});
            return;
        }
        if(file){
            setimage(URL.createObjectURL(file)) //create URL
        }
        console.log(file);
        setimagefile(file)
    }

    const onchangehandler=(e)=>{
        const name=e.target.name;
        const value=e.target.value;
        setdata(data=>({...data,[name]:value}))
    }

    const onsubmithandler=async(e)=>{
        e.preventDefault(); //to prevent reload
        console.log(image)
        const formdata=new FormData();
        formdata.append("name",data.name);
        formdata.append("desc",data.desc);
        formdata.append("price",Number(data.price));
        formdata.append("category",data.category);
        formdata.append("image",imagefile)

        const response = await axios.post(`${url}/api/food/add`,formdata)
        if(response.data.success){
            // reset the field values
            setdata({name:"",desc:"",price:"",category:"Salad"})
            setimage(null);
            toast.success(response.data.message,{autoClose:1000});// show success message
        }
        else{
            console.log("Error in adding food item")
            toast.error(response.data.message,{autoClose:1000});// show error message
        }
    }
  return (
    
    <div className="add">
        <ToastContainer/> 
      <form onSubmit={(e)=>(onsubmithandler(e))} action="" className="flexcol">
        <div className="addimg flexcol">
            <p>Upload Image</p>
            <label htmlFor="image">
                <img src={image?image:assets.upload_area} alt="" />
            </label>
            <input onChange={(e)=>handleimage(e)} type="file" name="image" id="image" hidden required/>
        </div>
        <div className="addname flexcol">
            <p>Product name</p>
            <input onChange={(e)=>onchangehandler(e)} value={data.name} type="text" name="name"  placeholder="Type here"/>
        </div>
        <div className="adddesc flexcol">
            <p>Product Description</p>
            <textarea onChange={(e)=>onchangehandler(e)} value={data.desc} name="desc" rows="6" placeholder="Write content here" id="desc" required></textarea>
        </div>
        <div className="addcatprice">
            <div className="addcat flexcol">
                <p>Product Category</p>
                <select onChange={onchangehandler} name="category" id="category">
                    <option value="Salad">Salad</option>
                    <option value="Rolls">Rolls</option>
                    <option value="Deserts">Deserts</option>
                    <option value="Sandwich">Sandwich</option>
                    <option value="Cake">Cake</option>
                    <option value="Pure veg">Pure veg</option>
                    <option value="Pasta">Pasta</option>
                    <option value="Noodles">Noodles</option>
                </select>
            </div>
            <div className="addprice flexcol">
                <p>Product Price</p>
                <input onChange={(e)=>onchangehandler(e)} value={data.price} type="Number" name="price" placeholder="$20"/>
            </div>
        </div>
        <button  type="submit" className="addbtn"> ADD</button>
      </form>
    </div>
  )
}

export default Add
