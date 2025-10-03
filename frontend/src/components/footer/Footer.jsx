import { assets } from "../../assets/frontend_assets/assets"
import "./Footer.css"
const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footercontent">
        <div className="footercontentleft">
            <img src={assets.logo} alt="" />
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis architecto molestiae excepturi expedita, quo ipsam maxime cupiditate consequatur ad accusamus eveniet perferendis laudantium odit minima nulla est, officiis eius iusto.</p>
             <div className="footersocialicons">
                <img src={assets.facebook_icon} alt="" />
                <img src={assets.twitter_icon} alt="" />
                <img src={assets.linkedin_icon} alt="" />
             </div>
        </div>
        <div className="footercontentcenter">
            <h2>COMPANY</h2>
            <ul>
                <li>Home</li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy Policy</li>
            </ul>
            
        </div>
        <div className="footercontentright">
            <h2>GET IN TOUCH</h2>
            <ul>
                <li>+1-321-232-2323</li>
                <li>contact@tomato.com</li>
            </ul>
        </div>
      </div>
      <hr />
      <p className="footercopyright">Copyright 2024 © Tomato.com - All Right Reserved</p>
    </div>
  )
}

export default Footer
