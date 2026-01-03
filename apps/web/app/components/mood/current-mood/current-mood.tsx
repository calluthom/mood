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

  const getBackground = useMemo(() => {
    if (!currentMood) return;

    switch (currentMood.type) {
      case 'Pleasant':
        return (
          <Image
            src="/backgrounds/pleasant.svg"
            alt="Pleasant background"
            fill
            className="object-cover rounded-3xl"
          />
        );
      case 'Excited':
        return (
          <Image
            src="/backgrounds/excited.svg"
            alt="Excited background"
            fill
            className="object-cover rounded-3xl"
          />
        );
      case 'Sad':
        return (
          <Image
            src="/backgrounds/sad.svg"
            alt="Sad background"
            fill
            className="object-cover rounded-3xl"
          />
        );
    }
  }, [currentMood]);

  const getEmojiLottie = useMemo(() => {
    if (!currentMood) return;

    switch (currentMood.type) {
      case 'Pleasant':
        return (
          <Lottie
            src="/emojis/pleasant.json"
            loop
            autoplay
            style={{ height: 260, width: 260 }}
          />
        );
      case 'Excited':
        return (
          <Lottie
            src="/emojis/excited.json"
            loop
            autoplay
            style={{ height: 260, width: 260 }}
          />
        );
      case 'Sad':
        return (
          <Lottie
            src="/emojis/sad.json"
            loop
            autoplay
            style={{ height: 260, width: 260 }}
          />
        );
    }
  }, [currentMood]);

  if (currentMood === null) {
    // TODO: Empty State
    return <div>Empty State</div>;
  }

  const theme = moodTheme[currentMood.type];

  return (
    <div className="relative flex flex-col items-center justify-center h-full w-full">
      <div className="absolute inset-0 -z-10">{getBackground}</div>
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
      {getEmojiLottie}
    </div>
  );
}
