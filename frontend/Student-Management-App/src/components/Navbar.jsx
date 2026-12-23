import React from "react";
import { GraduationCap, Users } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <div className="logo">
          <GraduationCap size={25} />
        </div>
        <div>
          <h2>EduManage</h2>
          <span>Student Management System</span>
        </div>
      </div>

      <div className="nav-right">
        <Users size={19} />
        <span>Admin Dashboard</span>
      </div>
    </nav>
  );
}

export default Navbar;