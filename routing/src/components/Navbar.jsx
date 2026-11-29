import { NavLink } from 'react-router';
import '../App.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-brand">Routing exercise</div>
      <ul className="nav-links">
        <li>
          {/* 'end' ensures '/' only matches the exact home path */}
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/About" className={({ isActive }) => (isActive ? 'active' : '')}>
            About
          </NavLink>
        </li>
        <li>
          <NavLink to="/Products" className={({ isActive }) => (isActive ? 'active' : '')}>
            Products
          </NavLink>
        </li>
        <li>
          <NavLink to="/blog" className={({isActive})=> (isActive ? 'active' : '')}>
            Blogs
          </NavLink>
        </li>
        <li>
          <NavLink to="/Contact" className={({ isActive }) => (isActive ? 'active' : '')}>
            Contact
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
