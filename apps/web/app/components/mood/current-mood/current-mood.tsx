'use client';

import { MoodType } from '@repo/database';
import Image from 'next/image';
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
  const { selectedMood } = useMood();

  const backgrounds = ['Pleasant', 'Excited', 'Sad'] as const;

  if (selectedMood === null) {
    return (
      <div className="relative flex flex-col items-center justify-center h-full w-full gap-8">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/backgrounds/pleasant.svg"
            alt="Empty state background"
            fill
            className="object-cover rounded-3xl opacity-50"
          />
        </div>
        <div className="flex flex-col items-center text-center px-8">
          <h1 className="text-caption text-midnight-300">
            {t('mood.mood_container.empty_state.subtitle')}
          </h1>
          <h1 className="text-display text-midnight-400">
            {t('mood.mood_container.empty_state.title')}
          </h1>
          <p className="text-body text-midnight-400 max-w-md">
            {t('mood.mood_container.empty_state.body')}
          </p>
        </div>
      </div>
    );
  }

  const theme = moodTheme[selectedMood.type];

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
              selectedMood?.type === mood ? 'opacity-100' : 'opacity-0'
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
            mood: selectedMood.type.toLowerCase(),
          })}
        </h1>
        <p className={`text-body ${theme.body}`}>
          {t(`mood.mood_container.body.${selectedMood.type.toLowerCase()}`)}
        </p>
      </div>
      <Lottie
        src={`/emojis/${selectedMood.type.toLowerCase()}.json`}
        loop
        autoplay
        style={{ height: 260, width: 260 }}
      />
    </div>
  );
}
