import { useState } from "react"
import Explore from "../../components/explore/Explore"
import Header from "../../components/header/Header"
import "./home.css"
import FoodDisplay from "../../components/fooddisplay/FoodDisplay"
import Appdownload from "../../components/Appdownload/Appdownload"
const Home = () => {
    const [cat,setcat]=useState("All")
  return (
    <div className="home">
      <Header />
      <Explore cat={cat} setcat={setcat}/>
      <FoodDisplay cat={cat} />
      <Appdownload/>
    </div>
  )
}

export default Home
