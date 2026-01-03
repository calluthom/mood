'use client';

import { Mood } from '@repo/database';
import Image from 'next/image';

export enum MoodCardSize {
  Regular = 'regular',
  Large = 'large',
}

interface MoodCardProps {
  size?: MoodCardSize;
  mood: Mood;
  onClick: () => void;
}

const sizeTheme: Record<
  MoodCardSize,
  { container: string; moodText: string; timeText: string; emoji: string }
> = {
  [MoodCardSize.Regular]: {
    container: 'flex-row p-6 rounded-3xl items-center gap-4',
    moodText: 'text-label',
    timeText: 'text-small',
    emoji: 'size-12',
  },
  [MoodCardSize.Large]: {
    container: 'flex-col rounded-4xl',
    moodText: 'text-heading',
    timeText: '', // No time text on the large cards
    emoji: 'size-16',
  },
};

export default function MoodCard({
  mood,
  size = MoodCardSize.Regular,
  onClick,
}: MoodCardProps) {
  const theme = sizeTheme[size];

  return (
    <button
      onClick={onClick}
      className={`flex ${theme.container}  bg-white cursor-pointer hover:bg-lavender-200 hover:opacity-50 transition-opacity`}
    >
      <div className={`relative ${theme.emoji}`}>
        <Image
          src={`/emojis/${mood.type.toLowerCase()}.svg`}
          alt={`mood emoji ${mood.type.toLowerCase()}`}
          fill
        />
      </div>
      <div className="flex flex-col gap-1">
        <span className={theme.moodText}>{mood.type}</span>
        <span className={theme.timeText}>{new Date(mood.createdAt).toDateString()}</span>
      </div>
    </button>
  );
}
