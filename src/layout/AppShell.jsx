import { NavLink, Outlet, useLocation } from 'react-router';
import { SECTIONS } from '../data/assignmentCatalog';

export default function AppShell() {
  const location = useLocation();

  return (
    <div className="swiss-shell">
      <aside className="swiss-sidebar" aria-label="Assignment sections">
        <div className="sidebar-masthead">
          <span className="masthead-kicker">IWD // ASSGN.03</span>
          <h2 className="masthead-title">React JS Practical</h2>
          <p className="masthead-meta">30 EXERCISES · 06 MODULES</p>
        </div>

        <nav className="sidebar-nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `sidebar-link${isActive ? ' is-active' : ''}`
            }
          >
            <span className="sidebar-num">00</span>
            <span className="sidebar-label">Overview</span>
            <span className="sidebar-range">ALL 30</span>
          </NavLink>

          {SECTIONS.map((sec) => (
            <NavLink
              key={sec.id}
              to={sec.path}
              className={({ isActive }) =>
                `sidebar-link${isActive ? ' is-active' : ''}`
              }
            >
              <span className="sidebar-num">{sec.num}</span>
              <span className="sidebar-label">{sec.title}</span>
              <span className="sidebar-range">{sec.range}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <strong>Evaluation Format</strong>
          4 random questions · 5 marks each (20 pts total) · 5 min group brief.
        </div>
      </aside>

      <div className="swiss-main">
        <header className="workspace-topbar">
          <div className="topbar-breadcrumb">
            ROUTE: {location.pathname}
            {location.hash}
          </div>
          <div className="topbar-badges">
            <span className="swiss-pill">2 STUDENTS / GROUP</span>
            <span className="swiss-pill swiss-pill--signal">LIVE DEMO</span>
          </div>
        </header>

        <main className="workspace-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
