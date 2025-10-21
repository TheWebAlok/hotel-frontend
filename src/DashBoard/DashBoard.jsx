import React from "react";
import { Link, useLocation, Outlet } from "react-router-dom";
import "./DashBoard.css";

function DashBoard() {
  const location = useLocation();

  // Function to check active link
  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <div className="dashboard-layout">
      <div className="row">
        {/* Sidebar */}
        <div className="col-md-3">
          <ul className="menu">
            {/* Rooms */}
            <li className={isActive("/dashboard/add-room") ? "active" : ""}>
              <Link to="/dashboard/add-room">Add Room</Link>
            </li>

            {/* Menu */}
            <li className={isActive("/dashboard/menu-add") ? "active" : ""}>
              <Link to="/dashboard/menu-add">Add Menu</Link>
            </li>
            <li className={isActive("/dashboard/menu-show") ? "active" : ""}>
              <Link to="/dashboard/menu-show">Show Menu</Link>
            </li>
            <li className={isActive("/dashboard/menu-order") ? "active" : ""}>
              <Link to="/dashboard/menu-order">Orders</Link>
            </li>

            {/* Users */}
            <li className={isActive("/dashboard/users") ? "active" : ""}>
              <Link to="/dashboard/users">Users</Link>
            </li>

            {/* Events */}
            <li className={isActive("/dashboard/add-event") ? "active" : ""}>
              <Link to="/dashboard/add-event">Add Event</Link>
            </li>
            <li className={isActive("/dashboard/show-event") ? "active" : ""}>
              <Link to="/dashboard/show-event">Show Events</Link>
            </li>
          </ul>
        </div>

        {/* Content Area */}
        <div className="col-md-9">
          {/* Nested routes will render here */}
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default DashBoard;
