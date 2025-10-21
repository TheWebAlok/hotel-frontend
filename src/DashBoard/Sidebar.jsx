import { Link, useLocation } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <div className="sidebar">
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

        {/* Event Management */}
        <li className={isActive("/dashboard/add-event") ? "active" : ""}>
          <Link to="/dashboard/add-event">Add Event</Link>
        </li>
        <li className={isActive("/dashboard/show-event") ? "active" : ""}>
          <Link to="/dashboard/show-event">Show Events</Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
