import React, { useState } from "react";
import './NavBar.css';
import logo from './logo.png';
import contactimg from '../assets/contact.png';
import { Link } from "react-scroll";

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* Logo */}
      <img src={logo} alt="logo" className="logo" />

      {/* Hamburger icon (visible only on mobile) */}
      <div className="hamburger" onClick={() => setIsMenuOpen(!isMenuOpen)}>
        ☰
      </div>

      {/* Menu items */}
      <div className={`menue ${isMenuOpen ? "open" : ""}`}>
        <Link className="menuitem" to="home" smooth={true} duration={500}>
          Home
        </Link>

        <Link className="menuitem" to="about" smooth={true} duration={500}>
          Skills
        </Link>

        <Link className="menuitem" to="portfolio" smooth={true} duration={500}>
          Projects
        </Link>

         <a href="/shahrooz_cv.pdf" download className="menuitem">
  Download CV
</a>


        {/* Mobile contact button */}
        <Link
          to="contact"
          smooth={true}
          duration={500}
          offset={-50} // adjust if navbar hides section top
        >
          <button className="mobilecontact">
            <img src={contactimg} alt="img" className="desktopcontacticon" />
            Contact Me
          </button>
        </Link>
      </div>

      {/* Desktop contact button */}
      <Link
        to="contact"
        smooth={true}
        duration={500}
        offset={-50}
      >
        <button className="desktopbutton">
          <img src={contactimg} alt="img" className="desktopcontacticon" />
          Contact Me
        </button>
      </Link>
    </nav>
  );
};

export default NavBar;
