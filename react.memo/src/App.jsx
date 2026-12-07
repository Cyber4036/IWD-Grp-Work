import './App.css';
import Parent from './components/Q_21';
import CounterWithList from './components/Q_22';
import QuestHeavyCalc from './components/Q_23';
import TodoApp from './components/Q_24';
import ClockDashboard from './components/Q_25';

const EXERCISES = [
  { id: 'q21', title: '21. Parent & Memoized Child', Component: Parent },
  { id: 'q22', title: '22. Counter with Memoized List', Component: CounterWithList },
  { id: 'q23', title: '23. Heavy Calculation (React.memo)', Component: QuestHeavyCalc },
  { id: 'q24', title: '24. Todo App (Memoized List)', Component: TodoApp },
  { id: 'q25', title: '25. Live Clock Dashboard', Component: ClockDashboard },
];

export default function App() {
  return (
    <main className="container">
      <header className="page-header">
        <h1>5. React.memo Exercises</h1>
        <p className="subtitle">
          Open the browser console to see which components re-render on state changes.
        </p>
      </header>

      <div className="exercises">
        {EXERCISES.map(({ id, title, Component }) => (
          <section key={id} className="exercise-card">
            <h2>{title}</h2>
            <Component />
          </section>
        ))}
      </div>
    </main>
  );
}
