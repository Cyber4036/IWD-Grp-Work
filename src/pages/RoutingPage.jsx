import { Link, Outlet, useLocation } from 'react-router';
import { QUESTIONS, SECTIONS, formatQ } from '../data/assignmentCatalog';
import SectionHeader from '../layout/SectionHeader';
import Navbar from '../exercises/routing/Navbar';

const SECTION = SECTIONS.find((s) => s.id === 'routing');
const SECTION_QUESTIONS = QUESTIONS.filter((q) => q.sectionId === 'routing');

export default function RoutingPage() {
  const location = useLocation();

  return (
    <div>
      <SectionHeader section={SECTION} />

      <div className="catalog-section" style={{ marginBottom: '1.75rem' }}>
        <header className="catalog-section-head">
          <div className="catalog-section-title">
            <span className="q-badge">Q16–Q20</span>
            <h2>Router Exercise Map (Click to Jump Live)</h2>
          </div>
        </header>
        <div className="catalog-rows">
          {SECTION_QUESTIONS.map((item) => (
            <Link key={item.number} to={item.href} className="catalog-row">
              <span className="catalog-qnum">{formatQ(item.number)}</span>
              <span className="catalog-prompt">
                <strong>{item.title}:</strong> {item.prompt}
              </span>
              <span className="catalog-file">{item.sourceFile}</span>
            </Link>
          ))}
        </div>
      </div>

      <section className="routing-browser-frame" aria-label="React Router live preview">
        <div className="browser-chrome">
          <div className="chrome-dots" aria-hidden="true">
            <span className="chrome-dot chrome-dot--red" />
            <span className="chrome-dot chrome-dot--yellow" />
            <span className="chrome-dot" />
          </div>

          <div className="chrome-url" title="Active URL path">
            URL: {location.pathname}
          </div>

          <div className="chrome-quick-tests">
            <Link to="/routing/products/laptop" className="jump-chip">
              Test Q17 (:productId)
            </Link>
            <Link
              to="/routing/blog/understanding-nested-routes"
              className="jump-chip"
            >
              Test Q20 (:slug)
            </Link>
            <Link to="/routing/undefined-route-demo" className="jump-chip">
              Test Q19 (404)
            </Link>
          </div>
        </div>

        <div className="routing-viewport">
          <Navbar />
          <div className="routing-outlet-pad">
            <Outlet />
          </div>
        </div>
      </section>
    </div>
  );
}
