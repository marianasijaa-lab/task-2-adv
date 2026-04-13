import { useState } from "react";
import topBanner from "../assets/Top Banner.png";
import shape from "../assets/shape-14.png";
import { FaBars, FaArrowRight } from "react-icons/fa";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <div className="nav-wrapper container">
      <div
        className="top-bar"
        style={{ backgroundImage: `url(${topBanner})` }}
      >
  <div className="top-bar-content">
    <span className="top-bar-text">
      Admission is Open, Grab your seat now
    </span>
    <FaArrowRight className="top-bar-arrow-icon" aria-hidden />
  </div>
</div>

      <nav className="navbar">
        <div className="logo-box">
          <div className="logo-icon">
            <img src={shape} alt="Shape" />
          </div>
          <div className="logo-name">
          Little Learners
          </div>
        </div>

        <ul className={`nav-links${open ? " open" : ""}`}>
          <li className="active">Home</li>
          <li>About Us</li>
          <li>Academics</li>
          <li>Admissions</li>
          <li>Student Life</li>
          <li className="contact">Contact</li>
        </ul>

        <button className="menu-btn" onClick={() => setOpen(!open)}><FaBars /></button>
      </nav>
    </div>
  );
}
