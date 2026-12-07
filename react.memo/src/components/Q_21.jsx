import { useState, memo } from 'react';

const Child = memo(function Child({ label }) {
  console.log('Child rendered');
  return <p>Prop value: {label}</p>;
});

export default function Parent() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <div className="row">
        <button onClick={() => setCount(c => c + 1)}>Parent Count: {count}</button>
      </div>
      {/* Does not re-render when count changes because "label" never changes */}
      <Child label="Static Title" />
    </div>
  );
}