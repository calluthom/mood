'use client';

import { Mood } from '@repo/database';
import Image from 'next/image';
import { useMemo } from 'react';
import Lottie from '../lottie/lottie';
import { useTranslations } from 'next-intl';

interface MoodContainerProps {
  mood: Mood;
}
export default function MoodContainer({ mood }: MoodContainerProps) {
  const t = useTranslations();

  const getBackground = useMemo(() => {
    switch (mood.type) {
      case 'Pleasant':
        return (
          <Image
            src="/backgrounds/pleasant.svg"
            alt="Pleasant background"
            fill
            className="object-center"
          />
        );
      case 'Excited':
        return (
          <Image
            src="/backgrounds/excited.svg"
            alt="Excited background"
            fill
            className="object-center"
          />
        );
      case 'Sad':
        return (
          <Image
            src="/backgrounds/sad.svg"
            alt="Sad background"
            fill
            className="object-center"
          />
        );
    }
  }, [mood.type]);

  const getEmojiLottie = useMemo(() => {
    switch (mood.type) {
      case 'Pleasant':
        return (
          <Lottie
            src="/emojis/pleasant.json"
            loop
            autoplay
            style={{ height: 200, width: 200 }}
          />
        );
      case 'Excited':
        return (
          <Lottie
            src="/emojis/excited.json"
            loop
            autoplay
            style={{ height: 200, width: 200 }}
          />
        );
      case 'Sad':
        return (
          <Lottie
            src="/emojis/sad.json"
            loop
            autoplay
            style={{ height: 200, width: 200 }}
          />
        );
    }
  }, [mood.type]);

  return (
    <div className="relative flex flex-col items-center justify-center h-full w-full">
      <div className="absolute inset-0 -z-10">{getBackground}</div>
      <h1 className="text-caption text-midnight-300">
        {t('mood.mood_container.current_mood')}
      </h1>
      <h1 className="text-display text-midnight-400">
        {t('mood.mood_container.mood_feeling', {
          mood: mood.type.toLowerCase(),
        })}
      </h1>
      <p className="text-body">
        {t(`mood.mood_container.body.${mood.type.toLowerCase()}`)}
      </p>
      {getEmojiLottie}
    </div>
  );
}
