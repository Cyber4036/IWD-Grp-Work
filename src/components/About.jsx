import { Link } from 'react-router';

export default function About() {
  return (
    <main className="page-wrap">
      <header className="page-header">
        <div>
          <span className="kicker">Question 16 · About Route</span>
          <h1>About This Assignment</h1>
          <p className="page-lead">
            Unified React JS practical built directly on the React Router skeleton (Questions 16–20)
            without wrapper boilerplate.
          </p>
        </div>
      </header>

      <div className="swiss-grid">
        <div className="grid-cell">
          <h3>Route Directory (Q16–Q20)</h3>
          <p><code>/</code> — Home: Components (01–05), Events (06–10), Forms (11–15)</p>
          <p><code>/memo</code> — React.memo optimization exercises (21–25)</p>
          <p><code>/forms</code> — Domain Registration Forms (26–30)</p>
          <p><code>/products</code> &amp; <code>/products/:productId</code> — Product details URL params (Q17)</p>
          <p><code>/blog</code> &amp; <code>/blog/:slug</code> — Nested Outlet routes (Q20)</p>
          <p><code>/about</code> &amp; <code>/contact</code> — Static pages (Q16)</p>
        </div>

        <div className="grid-cell">
          <h3>Test 404 Route (Q19)</h3>
          <p>
            Any undefined route falls back to the wildcard <code>*</code> route and renders{' '}
            <code>NotFound</code>.
          </p>
          <div>
            <Link to="/non-existent-route" className="btn btn-primary">
              Trigger 404 Page →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
