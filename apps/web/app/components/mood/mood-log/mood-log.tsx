'use client';

import { useMood } from '../../../providers/mood-provider';

export default function MoodLog() {
  const { allMoods } = useMood();

  return (
    <div>
      <h2>Mood Log</h2>
      <ul>
        {allMoods.map((mood) => (
          <li key={mood.id}>{mood.type}</li>
        ))}
      </ul>
    </div>
  );
}
