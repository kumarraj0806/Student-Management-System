import {
  GraduationCap,
  LayoutDashboard,
  Users,
  UserPlus,
  X,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const menuItems = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Students",
    path: "/students",
    icon: Users,
  },
  {
    name: "Register Student",
    path: "/register",
    icon: UserPlus,
  },
];

function Sidebar({ collapsed, mobileOpen, onClose }) {
  return (
    <aside
      className={`sidebar ${collapsed ? "collapsed" : ""} ${
        mobileOpen ? "mobile-open" : ""
      }`}
    >
      <div className="sidebar-brand">
        <GraduationCap size={32} />

        <div className="brand-text">
          <h2>EduManage</h2>
          <span>Student Portal</span>
        </div>

        <button
          className="mobile-close"
          onClick={onClose}
          aria-label="Close sidebar"
        >
          <X size={22} />
        </button>
      </div>

      <p className="menu-label">WORKSPACE</p>

      <nav className="sidebar-nav">
        {menuItems.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            onClick={onClose}
            title={name}
            className={({ isActive }) =>
              `nav-item ${isActive ? "active" : ""}`
            }
          >
            <Icon size={21} />
            <span>{name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p>Student Management System</p>
        <span>Version 1.0</span>
      </div>
    </aside>
  );
}

export default Sidebar;