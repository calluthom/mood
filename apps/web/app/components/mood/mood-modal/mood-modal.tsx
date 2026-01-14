'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { createMood } from '../../../lib/mood-api';
import MoodCard, { MoodCardSize } from '../mood-card';

interface MoodModalProps {
  onMoodCreated: () => void;
}

export default function MoodModal({ onMoodCreated }: MoodModalProps) {
  const t = useTranslations();
  const [error, setError] = useState<string | null>(null);

  const handleMoodClick = async (type: 'Pleasant' | 'Excited' | 'Sad') => {
    setError(null);
    try {
      await createMood(type);
      onMoodCreated();
    } catch {
      setError('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="flex flex-col gap-12 p-12 pt-8">
      <h1 className="text-display text-center">
        {t('mood.mood_side_bar.cta.modal.title')}
      </h1>
      {error && (
        <p className="text-red-500 text-center text-label">{error}</p>
      )}
      <div className="flex flex-row w-full gap-4">
        <MoodCard
          moodType="Pleasant"
          size={MoodCardSize.Large}
          onClick={() => handleMoodClick('Pleasant')}
        />
        <MoodCard
          moodType="Excited"
          size={MoodCardSize.Large}
          onClick={() => handleMoodClick('Excited')}
        />
        <MoodCard
          moodType="Sad"
          size={MoodCardSize.Large}
          onClick={() => handleMoodClick('Sad')}
        />
      </div>
    </div>
  );
}
