import { useState, memo } from 'react';

const ItemList = memo(function ItemList({ items }) {
  console.log('ItemList rendered');
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
});

// Defined outside component (or via useState) so array reference stays stable
const ITEMS = ['Item A', 'Item B', 'Item C'];

export default function CounterWithList() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button onClick={() => setCount(c => c + 1)}>Count: {count}</button>
      <ItemList items={ITEMS} />
    </div>
  );
}