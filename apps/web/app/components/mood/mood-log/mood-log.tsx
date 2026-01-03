'use client';

import { useMood } from '../../../providers/mood-provider';
import MoodCard from '../mood-card';

export default function MoodLog() {
  const { allMoods } = useMood();

  return (
    <div className="flex flex-col gap-2">
      {allMoods.map((mood, index) => (
        <MoodCard
          key={index}
          mood={mood}
          onClick={() => console.log('hello')}
        />
      ))}
    </div>
  );
}
