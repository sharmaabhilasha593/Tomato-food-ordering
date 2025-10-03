import React, { useState } from 'react'
import "./Explore.css"
import { assets } from '../../assets/frontend_assets/assets'
import { menu_list } from '../../assets/frontend_assets/assets'
const Explore = ({cat,setcat}) => {
  
  return (
    <div className='explore' id='explore'>
      
        <h1>Explore our menu</h1>
        <p className='exploretext'>Choose from a variety of delicious options featuring fresh ingredients and bold flavors. Our mission is to satisfy your cravings and elevate you dining experience , one delicious meet at a time</p>
        <div className="explorelist">
            {menu_list.map((item,ind)=>{
                return (//mtlb agr kisi new category pr click kiya tha wo select ho jayegi or agr already selected wale pr fr se clck ke diya to wo deselect ho jayega 
                    <div onClick={()=>setcat(prev=>prev===item.menu_name?"All":item.menu_name)} key={ind} className="explorelistitem">
                        <img className={cat===item.menu_name?"active":""} src={item.menu_image} alt="" />
                        <p>{item.menu_name}</p>
                    </div>
                )
            })}
        </div>
        <hr />
    </div>
  )
}

export default Explore
