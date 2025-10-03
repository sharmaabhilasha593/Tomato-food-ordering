import React, { useState } from 'react'
import Navbar from './components/navbar/Navbar'
import { Routes,Route } from 'react-router-dom'
import Home from './pages/home/home'
import Cart from './pages/cart/cart'
import Placeorder from './pages/placeorder/Placeorder'
import Footer from './components/footer/Footer'
import Appdownload from './components/Appdownload/Appdownload'
import Loginpopup from './components/loginpopup/Loginpopup'
const App = () => {
  const [showlogin,setshowlogin]=useState(false)
  const [shownavmenu,setshownavmenu]=useState(true);

  return (
    <>
    {showlogin?<Loginpopup setshowlogin={setshowlogin}/>:<></>}
    <div className='app'>
      <Navbar shownavmenu={shownavmenu} setshownavmenu={setshownavmenu} setshowlogin={setshowlogin}/>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/cart' element={<Cart/>}></Route>
        <Route path='/order' element={<Placeorder/>}></Route>
      </Routes>
    </div>
    <Footer/>
    </>
    
  )
}

export default App
