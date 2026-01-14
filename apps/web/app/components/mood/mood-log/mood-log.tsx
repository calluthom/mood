'use client';

import { useMood } from '../../../providers/mood-provider';
import MoodCard from '../mood-card';

export default function MoodLog() {
  const { allMoods, selectedMood, setSelectedMood } = useMood();

  return (
    <div className="flex flex-col gap-2">
      {allMoods.map((mood, index) => (
        <MoodCard
          key={index}
          moodType={mood.type}
          createdAt={new Date(mood.createdAt).toDateString()}
          isSelected={selectedMood?.id === mood.id}
          onClick={() => setSelectedMood(mood)}
        />
      ))}
    </div>
  );
}
