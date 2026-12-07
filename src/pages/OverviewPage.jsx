import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { QUESTIONS, SECTIONS, formatQ } from '../data/assignmentCatalog';

function pickFourRandom() {
  const pool = [...QUESTIONS];
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, 4).sort((a, b) => a.number - b.number);
}

export default function OverviewPage() {
  const [query, setQuery] = useState('');
  const [drawn, setDrawn] = useState([]);

  const filteredQuestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return QUESTIONS;
    return QUESTIONS.filter(
      (item) =>
        formatQ(item.number).toLowerCase().includes(q) ||
        String(item.number) === q ||
        item.title.toLowerCase().includes(q) ||
        item.prompt.toLowerCase().includes(q) ||
        item.sourceFile.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div>
      <section className="hero-grid">
        <div className="hero-main">
          <span className="section-kicker">
            INTERACTIVE WEB DEVELOPMENT · PRACTICAL 03
          </span>
          <h1>Unified React JS Assignment</h1>
          <p className="hero-lead">
            All 30 practical exercises across Components, Events, Forms Handling,
            Routing, React.memo, and Registration Forms consolidated into one
            navigable workspace for live presentation.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <Link to="/components" className="brutal-btn">
              Start Presentation (Q01) →
            </Link>
            <Link to="/routing" className="brutal-btn brutal-btn--white">
              Open Router Sandbox (Q16–Q20)
            </Link>
          </div>
        </div>

        <aside className="hero-aside">
          <div>
            <h2>Presentation Brief</h2>
            <ul className="eval-list">
              <li>
                <strong>4 random questions</strong> selected for live defense
              </li>
              <li>
                <strong>5 marks</strong> per question (<strong>20 marks</strong>{' '}
                total)
              </li>
              <li>
                <strong>5 minutes</strong> per group on computer
              </li>
              <li>
                Every card displays its <strong>source file path</strong> for
                quick code walkthroughs
              </li>
            </ul>
          </div>

          <div className="random-draw-box">
            <button
              type="button"
              className="brutal-btn brutal-btn--dark"
              style={{ width: '100%' }}
              onClick={() => setDrawn(pickFourRandom())}
            >
              Draw 4 Random Practice Questions
            </button>

            {drawn.length > 0 && (
              <div className="draw-results">
                {drawn.map((item) => (
                  <Link key={item.number} to={item.href} className="draw-badge">
                    {formatQ(item.number)} · {item.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </aside>
      </section>

      <div className="catalog-toolbar">
        <input
          type="search"
          className="catalog-search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter by question #, keyword, or filename (e.g. Q14, memo, email, Q_27)..."
          aria-label="Filter assignment questions"
        />
        <span className="catalog-count">
          Showing {filteredQuestions.length} of {QUESTIONS.length} Questions
        </span>
      </div>

      {SECTIONS.map((section) => {
        const items = filteredQuestions.filter(
          (q) => q.sectionId === section.id
        );
        if (items.length === 0) return null;

        return (
          <section key={section.id} className="catalog-section">
            <header className="catalog-section-head">
              <div className="catalog-section-title">
                <span className="q-badge">{section.num}</span>
                <h2>{section.title}</h2>
              </div>
              <Link to={section.path} className="brutal-btn">
                Open {section.range} →
              </Link>
            </header>

            <div className="catalog-rows">
              {items.map((item) => (
                <Link key={item.number} to={item.href} className="catalog-row">
                  <span className="catalog-qnum">{formatQ(item.number)}</span>
                  <span className="catalog-prompt">
                    <strong>{item.title}:</strong> {item.prompt}
                  </span>
                  <span className="catalog-file">{item.sourceFile}</span>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
