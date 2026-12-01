import { useState, useEffect, memo } from 'react';

const StaticHeader = memo(function StaticHeader() {
  console.log('StaticHeader rendered');
  return <header><h1>Dashboard</h1></header>;
});

const StaticFooter = memo(function StaticFooter() {
  console.log('StaticFooter rendered');
  return <footer><small>Static Footer Content</small></footer>;
});

function LiveClock() {
  const [time, setTime] = useState(() => new Date().toLocaleTimeString());

  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return <p>Current Time: {time}</p>;
}

export default function ClockDashboard() {
  return (
    <div>
      <StaticHeader />
      {/* State lives inside LiveClock, isolating 1-second updates */}
      <LiveClock />
      <StaticFooter />
    </div>
  );
}