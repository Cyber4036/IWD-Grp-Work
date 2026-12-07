import { QUESTIONS, SECTIONS } from '../data/assignmentCatalog';
import ExerciseCard from '../layout/ExerciseCard';
import SectionHeader from '../layout/SectionHeader';
import Parent from '../exercises/memo/Q_21';
import CounterWithList from '../exercises/memo/Q_22';
import QuestHeavyCalc from '../exercises/memo/Q_23';
import TodoApp from '../exercises/memo/Q_24';
import ClockDashboard from '../exercises/memo/Q_25';

const SECTION = SECTIONS.find((s) => s.id === 'memo');
const SECTION_QUESTIONS = QUESTIONS.filter((q) => q.sectionId === 'memo');

export default function MemoPage() {
  const [q21, q22, q23, q24, q25] = SECTION_QUESTIONS;

  return (
    <div>
      <SectionHeader section={SECTION} questions={SECTION_QUESTIONS} />

      <div className="catalog-toolbar" style={{ marginBottom: '1.75rem' }}>
        <span className="catalog-count">
          TIP: Open Browser DevTools Console to observe skipped child re-renders.
        </span>
      </div>

      <div className="exercise-stack">
        <ExerciseCard question={q21}>
          <Parent />
        </ExerciseCard>

        <ExerciseCard question={q22}>
          <CounterWithList />
        </ExerciseCard>

        <ExerciseCard question={q23}>
          <QuestHeavyCalc />
        </ExerciseCard>

        <ExerciseCard question={q24}>
          <TodoApp />
        </ExerciseCard>

        <ExerciseCard question={q25}>
          <ClockDashboard />
        </ExerciseCard>
      </div>
    </div>
  );
}
