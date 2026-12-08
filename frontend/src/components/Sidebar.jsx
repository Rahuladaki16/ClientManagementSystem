
import {
  LayoutDashboard,
  Users,
  UserPlus,
  Settings,
  LogOut,
  Briefcase
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <Briefcase size={28} />
        <h2>ClientFlow</h2>
      </div>

      <p className="menu-title">MAIN MENU</p>

      <nav className="sidebar-menu">

        <NavLink to="/" end className={({ isActive }) =>
          `menu-item ${isActive ? "active" : ""}`
        }>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/clients" className="menu-item">
          <Users size={20} />
          <span>Clients</span>
        </NavLink>

        <NavLink to="/add-client" className={({ isActive }) =>
          `menu-item ${isActive ? "active" : ""}`
        }>
          <UserPlus size={20} />
          <span>Add Client</span>
        </NavLink>

      </nav>

      <div className="sidebar-bottom">
        <a href="#" className="menu-item">
          <Settings size={20} />
          <span>Settings</span>
        </a>

        <a href="#" className="menu-item">
          <LogOut size={20} />
          <span>Logout</span>
        </a>
      </div>

    </aside>
  );
}

export default Sidebar;
