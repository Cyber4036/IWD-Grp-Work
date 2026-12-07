import { Link } from 'react-router';

export default function NotFound() {
  return (
    <main className="page-wrap">
      <header className="page-header">
        <div>
          <span className="kicker">Question 19 · Wildcard Route (*)</span>
          <h1>404 — Not Found</h1>
          <p className="page-lead">The route you navigated to does not exist.</p>
        </div>
        <Link to="/" className="btn btn-primary">
          ← Return Home
        </Link>
      </header>
    </main>
  );
}
