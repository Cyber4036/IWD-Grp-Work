import { NavLink } from 'react-router';

export default function Navbar() {
  return (
    <nav className="navbar" aria-label="Primary navigation">
      <div className="nav-brand">IWD // Practical 03</div>
      <ul className="nav-links">
        <li>
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Home (01–15)
          </NavLink>
        </li>
        <li>
          <NavLink to="/memo" className={({ isActive }) => (isActive ? 'active' : '')}>
            Memo (21–25)
          </NavLink>
        </li>
        <li>
          <NavLink to="/forms" className={({ isActive }) => (isActive ? 'active' : '')}>
            Forms (26–30)
          </NavLink>
        </li>
        <li>
          <NavLink to="/products" className={({ isActive }) => (isActive ? 'active' : '')}>
            Products
          </NavLink>
        </li>
        <li>
          <NavLink to="/blog" className={({ isActive }) => (isActive ? 'active' : '')}>
            Blog
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>
            About
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? 'active' : '')}>
            Contact
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
