import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <div id="footer">
      <div className="footertop">
        <div className="box">
          <span id="contact1">Contact Us</span>
          <span>+20 1234567890</span>
          <span>mo@gmail.com</span>
          <span>Address | City/Egypt</span>
        </div>
        <div className="box">
          <span id="services">Our Services</span>
          <span>Home</span>
          <span>Add Listing</span>
          <span>Rent</span>
        </div>
        <div className="box">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div className="box">
          <span id="quick">Quick Links</span>
          <span>Knowledge Base</span>
          <span>FAQ</span>
          <span>Contact</span>
        </div>
        <div className="box">
          <span id="logo">Private Property Rental</span>
         <Link to={"/contact"}> <button>Contact Us</button> </Link>
        </div>
      </div>
      <div className="footerbottom">
        <span>Privacy Policy</span>
        <span>|</span>
        <span>Use of terms </span>
      </div>
    </div>
  );
}

export default Footer;
