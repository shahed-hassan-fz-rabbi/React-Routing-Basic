import React from 'react';
import { NavLink } from 'react-router-dom';
import "./Header.css";

const Header = () => {
  return (
    <nav style={{ display: "flex", gap: "20px" }}>
      
      <NavLink to="/" end
        className={({ isActive }) => isActive ? "active" : ""}
      >
        Home
      </NavLink>

      <NavLink to="/about"
        className={({ isActive }) => isActive ? "active" : ""}
      >
        About
      </NavLink>

      <NavLink to="/blog"
        className={({ isActive }) => isActive ? "active" : ""}
      >
        Blog
      </NavLink>

    </nav>
  );
};

export default Header;