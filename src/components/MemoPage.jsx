import Parent from './memo/Q_21';
import CounterWithList from './memo/Q_22';
import QuestHeavyCalc from './memo/Q_23';
import TodoApp from './memo/Q_24';
import ClockDashboard from './memo/Q_25';

const MEMO_EXERCISES = [
  { num: '21', title: 'Parent & Memoized Child', prompt: 'Prevents child re-render when unrelated parent state changes.', Component: Parent },
  { num: '22', title: 'Counter with Memoized List', prompt: 'Keeps an unrelated item list memoized across counter updates.', Component: CounterWithList },
  { num: '23', title: 'Heavy Calculation (React.memo)', prompt: 'Skips expensive computation when theme toggles.', Component: QuestHeavyCalc },
  { num: '24', title: 'Todo App (Memoized List)', prompt: 'Prevents TodoList re-renders while typing into the input.', Component: TodoApp },
  { num: '25', title: 'Live Clock Dashboard', prompt: 'Isolates 1-second timer updates from static header and footer.', Component: ClockDashboard },
];

export default function MemoPage() {
  return (
    <main className="page-wrap">
      <header className="page-header">
        <div>
          <span className="kicker">Section 5 · Performance Optimization</span>
          <h1>React.memo Exercises (21–25)</h1>
          <p className="page-lead">
            Open the browser console to observe which memoized components skip re-renders on state
            updates.
          </p>
        </div>
      </header>

      <div className="swiss-grid">
        {MEMO_EXERCISES.map(({ num, title, prompt, Component }) => (
          <article key={num} className="grid-cell">
            <div className="cell-head">
              <span className="cell-num">{num}</span>
              <div>
                <h2 className="cell-title">{title}</h2>
                <p className="cell-prompt">{prompt}</p>
              </div>
            </div>
            <div className="cell-body">
              <Component />
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
