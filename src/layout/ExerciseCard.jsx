import { formatQ } from '../data/assignmentCatalog';

export default function ExerciseCard({ question, children }) {
  return (
    <article id={question.anchor} className="exercise-card">
      <header className="exercise-card-header">
        <div>
          <div className="exercise-card-title-row">
            <span className="q-badge">{formatQ(question.number)}</span>
            <h2>{question.title}</h2>
          </div>
          <p className="exercise-card-prompt">{question.prompt}</p>
        </div>
        <span className="source-tag">{question.sourceFile}</span>
      </header>

      <div className="exercise-stage">{children}</div>
    </article>
  );
}
