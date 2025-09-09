import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./sideBar.css";
import logo from "../../assets/images/logo.png";
import martlmweri from "../../assets/images/martlmweri.png";
import { TbTextGrammar } from "react-icons/tb";
import xma from "../../assets/images/xma.png";
import teqsti from "../../assets/images/teqsti.png";
import konvertacia from "../../assets/images/konvertacia.png";
import { GiHamburgerMenu } from "react-icons/gi";
import {
  MdKeyboardDoubleArrowLeft,
  MdKeyboardDoubleArrowRight,
} from "react-icons/md";
import { FaUser } from "react-icons/fa";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false); // 👈 for mobile menu

  return (
    <aside
      className={`sidebar ${collapsed ? "collapsed" : ""} ${
        mobileOpen ? "open" : ""
      }`}
    >
      <div>
        {collapsed ? (
          <MdKeyboardDoubleArrowRight
            className="toggle-button"
            onClick={() => setCollapsed(false)}
          />
        ) : (
          <MdKeyboardDoubleArrowLeft
            className="toggle-button"
            onClick={() => setCollapsed(true)}
          />
        )}

        <div className="sidebar-header">
          <img src={logo} alt="logo" />
          {!collapsed && <h1>ENAGRAM</h1>}
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
            <img src={martlmweri} alt="" />
            {!collapsed && "მართლმწერი"}
          </NavLink>

          <NavLink
            to="/compare"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            <TbTextGrammar />
            {!collapsed && "ტექსტის შედარება"}
          </NavLink>

          <NavLink
            to="/sound"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            <img src={xma} alt="" />
            {!collapsed && "ხმა → ტექსტი"}
          </NavLink>

          <NavLink
            to="/text"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            <img src={teqsti} alt="" />
            {!collapsed && "ტექსტი → ხმა"}
          </NavLink>

          <NavLink
            to="/convert"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            <img src={konvertacia} alt="" />
            {!collapsed && "PDF კონვერტაცია"}
          </NavLink>
        </nav>
      </div>

      <div className="sidebar-footer">
        <FaUser />
        {!collapsed && "ჩემი ანგარიში"}
      </div>

      {/* Burger toggles mobile menu */}
      <GiHamburgerMenu
        className="burger-icon"
        onClick={() => setMobileOpen(!mobileOpen)}
      />
    </aside>
  );
}
