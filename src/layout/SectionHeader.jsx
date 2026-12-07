import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { formatQ } from '../data/assignmentCatalog';

export default function SectionHeader({ section, questions }) {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const targetId = hash.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [hash]);

  return (
    <header className="section-header">
      <div className="section-header-top">
        <div>
          <span className="section-kicker">
            SECTION {section.num} · {section.range}
          </span>
          <h1>{section.title}</h1>
          <p className="section-summary">{section.summary}</p>
        </div>
      </div>

      {questions && questions.length > 0 && (
        <nav className="jump-strip" aria-label="Question anchors">
          {questions.map((q) => (
            <a key={q.number} href={`#${q.anchor}`} className="jump-chip">
              {formatQ(q.number)} · {q.title}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
