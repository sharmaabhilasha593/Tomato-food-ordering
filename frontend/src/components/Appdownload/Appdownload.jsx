import { assets } from "../../assets/frontend_assets/assets"
import "./Appdownload.css"
import React from 'react'

const Appdownload = () => {
  return (
    <div className="appdownload" id="appdownload">
      <p>For Better Experience Download <br/>Tomato App</p>
       <div className="platform">
        <img src={assets.play_store} alt="" />
        <img src={assets.app_store} alt="" />
       </div>
    </div>
  )
}

export default Appdownload
