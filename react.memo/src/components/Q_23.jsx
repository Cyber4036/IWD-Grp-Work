import { useState, memo } from 'react';

const HeavyCalculation = memo(function HeavyCalculation({ number }) {
  console.log('Running heavy calculation...');
  let total = 0;
  for (let i = 0; i < 50_000_000; i++) {
    total += number;
  }
  return <p>Computed Result: {total}</p>;
});

export default function QuestHeavyCalc() {
  const [base, setBase] = useState(5);
  const [theme, setTheme] = useState('light');

  const isDark = theme === 'dark';

  return (
    <div
      style={{
        padding: '12px',
        borderRadius: '6px',
        background: isDark ? '#111827' : '#ffffff',
        color: isDark ? '#f3f4f6' : '#111827',
        border: '1px solid var(--border)',
      }}
    >
      <div className="row">
        {/* Toggling theme skips HeavyCalculation completely */}
        <button onClick={() => setTheme(t => (t === 'light' ? 'dark' : 'light'))}>
          Theme: {theme}
        </button>
        <button onClick={() => setBase(b => b + 1)}>Increment Input ({base})</button>
      </div>
      <HeavyCalculation number={base} />
    </div>
  );
}

// import { useState, useMemo } from 'react';

// function runHeavyCalculation(number) {
//   console.log('Running heavy calculation...');
//   let total = 0;
//   for (let i = 0; i < 50_000_000; i++) {
//     total += number;
//   }
//   return total;
// }

// export default function QuestHeavyCalc() {
//   const [base, setBase] = useState(5);
//   const [theme, setTheme] = useState('light');

//   // Recomputes ONLY when `base` changes; toggling `theme` returns the cached value instantly
//   const computedResult = useMemo(() => runHeavyCalculation(base), [base]);

//   const isDark = theme === 'dark';

//   return (
//     <div
//       style={{
//         background: isDark ? '#222' : '#f9f9f9',
//         color: isDark ? '#fff' : '#111',
//         padding: '16px',
//         borderRadius: '8px',
//       }}
//     >
//       <button onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}>
//         Theme: {theme}
//       </button>
//       <button onClick={() => setBase((b) => b + 1)}>Increment Input</button>

//       {/* Even though this <p> re-renders on theme change, the loop does NOT re-run */}
//       <p>Computed Result: {computedResult}</p>
//     </div>
//   );
// }