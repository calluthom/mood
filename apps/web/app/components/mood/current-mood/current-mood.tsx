'use client';

import { MoodType } from '@repo/database';
import Image from 'next/image';
import { useMemo } from 'react';
import Lottie from '../../lottie';
import { useTranslations } from 'next-intl';
import { useMood } from '../../../providers/mood-provider';

const moodTheme: Record<
  MoodType,
  { heading: string; subheading: string; body: string }
> = {
  Pleasant: {
    heading: 'text-midnight-400',
    subheading: 'text-midnight-300',
    body: 'text-midnight-400',
  },
  Excited: {
    heading: 'text-white',
    subheading: 'text-white',
    body: 'text-white',
  },
  Sad: {
    heading: 'text-white',
    subheading: 'text-midnight-100',
    body: 'text-lavender-100 text-[22px]',
  },
};

export default function CurrentMood() {
  const t = useTranslations();
  const { currentMood } = useMood();

  const backgrounds = ['Pleasant', 'Excited', 'Sad'] as const;

  if (currentMood === null) {
    // TODO: Empty State
    return <div>Empty State</div>;
  }

  const theme = moodTheme[currentMood.type];

  return (
    <div className="relative flex flex-col items-center justify-center h-full w-full gap-12">
      <div className="absolute inset-0 -z-10">
        {backgrounds.map((mood) => (
          <Image
            key={mood}
            src={`/backgrounds/${mood.toLowerCase()}.svg`}
            alt={`${mood} background`}
            fill
            className={`object-cover rounded-3xl transition-opacity duration-500 ${
              currentMood?.type === mood ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>
      <div className="flex flex-col items-center">
        <h1 className={`text-caption ${theme.subheading}`}>
          {t('mood.mood_container.current_mood')}
        </h1>
        <h1 className={`text-display ${theme.heading}`}>
          {t('mood.mood_container.mood_feeling', {
            mood: currentMood.type.toLowerCase(),
          })}
        </h1>
        <p className={`text-body ${theme.body}`}>
          {t(`mood.mood_container.body.${currentMood.type.toLowerCase()}`)}
        </p>
      </div>
      <Lottie
        src={`/emojis/${currentMood.type.toLowerCase()}.json`}
        loop
        autoplay
        style={{ height: 260, width: 260 }}
      />
    </div>
  );
}
