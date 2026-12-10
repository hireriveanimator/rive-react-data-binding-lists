import { useEffect, useState } from 'react';
import Leaderboard from './Leaderboard';

const START = [
  { id: 'a1', name: 'Ana', score: 120 },
  { id: 'b2', name: 'Ben', score: 95 },
  { id: 'c3', name: 'You', score: 80, isYou: true },
];

// Demo: scores change every 2 seconds and the Rive list re-sorts itself.
export default function App() {
  const [players, setPlayers] = useState(START);

  useEffect(() => {
    const timer = setInterval(() => {
      setPlayers((list) =>
        list.map((p) => ({ ...p, score: p.score + Math.round(Math.random() * 30) }))
      );
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return <Leaderboard players={players} />;
}
