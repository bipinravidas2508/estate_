import React from "react";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";

const Footer = () => {
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  return (
    <>
      <footer className={isHomePage ? 'homePage_footer otherPage_footer': "otherPage_footer"}>
        <div className="container">
          <h4>REGAL RETREATS</h4>
          <p>
          Experience luxury and elegance in our handpicked retreats, from serene mountains to breathtaking coastlines. Indulge in world-class comfort and unforgettable stays.
          </p>
          <ul>
            <li>
              <Link to={"/"}>Home</Link>
            </li>
            <li>
              <Link to={"/termsandconditions"}>Terms&Conditions</Link>
            </li>
            <li>
              <Link to={"/"}>Contact</Link>
            </li>
          </ul>
        </div>
        <div className="container">
          <h4>Connect with us</h4>
          <p>+91 960836XXXX</p>
          <p>bipin.ravidas1020@gmail.com</p>
          <p>© All Rights Reserved By Bipin  Estate.</p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
