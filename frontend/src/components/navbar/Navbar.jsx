import { useContext, useState } from 'react'
import { assets } from '../../assets/frontend_assets/assets'
import './Navbar.css'
import { Link} from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { StoreContext } from '../../context/storecontext';
const Navbar = ({setshowlogin,shownavmenu,setshownavmenu}) => {
  const [menu,setmenu]=useState("home");
  const {carttotal,token,settoken}=useContext(StoreContext)
//   console.log("token in navbar",token)
  const navigate=useNavigate();
//   logout fnctn
    const logout=()=>{
        localStorage.removeItem("token");
        settoken("");
        navigate("/");
    }
  return (
    <div>        
        <div className='navbar'>
        <Link to="/"><img  src={assets.logo} className='logo' alt="" /></Link>
        <div className={"navmenu"}>
            <ul>
                <Link to="/" onClick={()=>{setmenu("home")}} className={menu==="home"?"active":""}>home</Link>
                <a href="#explore" onClick={()=>{setmenu("menu")}} className={menu==="menu"?"active":""}>menu</a>
                <a href="#appdownload" onClick={()=>{setmenu("mobile-app")}} className={menu==="mobile-app"?"active":""}>mobile app</a>
                <a href="#footer" onClick={()=>{setmenu("contact")}} className={menu==="contact"?"active":""}>contact</a>
            </ul>
        </div>
        <div className="navright">
            <img src={assets.search_icon} className='icon' alt="" />
            <div className="nav-search-icon">
                <Link to="/cart"><img src={assets.basket_icon} alt="" /></Link>
                <div className={carttotal===0?"":"dot"}></div>
            </div>
            {/* when there is some item in basket the dot will be visible and when the bsket is empty the dot will be empty */}
            {!token?<button onClick={()=>{setshowlogin(true)}} className='btn'>sign in</button>
            : <div className="navprofile">
                <img src={assets.profile_icon} alt="" />
                <ul className='navprofiledropdown'>
                    <li> <img src={assets.bag_icon} alt="" /><p>Orders</p></li>
                    <hr />
                    <li onClick={logout}> <img src={assets.logout_icon} alt="" /><p>Logout</p></li>
                </ul>
            </div>
            }
        </div>
        </div>
    </div>
  )
}

export default Navbar
