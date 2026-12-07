import { NavLink } from 'react-router';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-brand">Routing exercise</div>
      <ul className="nav-links">
        <li>
          {/* 'end' ensures '/routing' only matches the exact routing home path */}
          <NavLink to="/routing" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/routing/about" className={({ isActive }) => (isActive ? 'active' : '')}>
            About
          </NavLink>
        </li>
        <li>
          <NavLink to="/routing/products" className={({ isActive }) => (isActive ? 'active' : '')}>
            Products
          </NavLink>
        </li>
        <li>
          <NavLink to="/routing/blog" className={({isActive})=> (isActive ? 'active' : '')}>
            Blogs
          </NavLink>
        </li>
        <li>
          <NavLink to="/routing/contact" className={({ isActive }) => (isActive ? 'active' : '')}>
            Contact
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
