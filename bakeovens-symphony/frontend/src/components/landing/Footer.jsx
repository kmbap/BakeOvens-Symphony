import React from "react";
import "./Footer.css";
import logo from "../../assets/brand.png";

export default function Footer() {
  return (
    <div>
      <footer className="landing-footer">
        <div className="footer-content">
          <img src={logo} alt="BakeOven's" className="footer-logo" />
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} BakeOven's Symphony. All rights
            reserved
          </p>
        </div>
      </footer>
    </div>
  );
}
