import { useState } from "react"
import "./Loginpopup.css"
import axios from "axios"
import { assets } from "../../assets/frontend_assets/assets"
import { useContext } from "react"
import { StoreContext } from "../../context/storecontext"
import { ToastContainer, toast } from 'react-toastify';
const Loginpopup = ({setshowlogin}) => {
    const [currstate,setcurrstate]=useState("Sign Up")
    const [data,setdata]=useState({name:"",email:"",password:""})
    const {url,token,settoken}=useContext(StoreContext)
    const onchangehandler=(e)=>{
        const name=e.target.name
        const value=e.target.value;
        setdata(data=>({...data,[name]:value}))
    }
    const onsubmithandler=async(e)=>{
        e.preventDefault();
        console.log(data)
        // make api call to backend
        const response = await axios.post(`${url}/api/user/${currstate==="Login"?"login":"register"}`,data)
        if(response.data.success){  
            // agr successfully login ho jata hai to frontend will save the token given by server in response
            
            localStorage.setItem("token",response.data.token)
            settoken(localStorage.getItem("token")) // update the token in context

            toast.success(response.data.message,{autoClose:1000});
            setshowlogin(false); // to close the popup
        }
        else{
            toast.error(response.data.message,{autoClose:1000});
        }
    }
  return (
    <div className="loginpopup">
        <ToastContainer/>
        <form onSubmit={(e)=>onsubmithandler(e)} className="logincontainer">
            <div className="logintitle">
                <h2>{currstate}</h2>
                <img onClick={()=>setshowlogin(false)} src={assets.cross_icon} alt="" />
            </div>
            <div className="logininputs">
                {currstate==="Login"?<></>:<input type="text" onChange={(e)=>onchangehandler(e)} name="name" value={data.name} placeholder="Your name" required />}
                <input type="text" onChange={(e)=>onchangehandler(e)} name="email" value={data.email} placeholder="Your email" required />
                <input type="text" onChange={(e)=>onchangehandler(e)} name="password" value={data.password} placeholder="Password" required/>
            </div>
            <button type="submit" className="createbtn">{currstate==="Sign Up"?"Create account":"Login"}</button>
            <div className="logincondition">
                <input type="checkbox" name="condition" required/>
                <p>By continuing, I agree to the terms of use & privacy policy</p>
            </div>
            {currstate==="Login"
                ?<p>Create a new account? <span onClick={()=>setcurrstate("Sign Up")} >Click here</span></p>
                :<p>Already have an account? <span onClick={()=>setcurrstate("Login")}>Login here</span></p>
            }
        </form>
    </div>
  )
}

export default Loginpopup
