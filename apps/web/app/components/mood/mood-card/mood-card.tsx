'use client';

import type { MoodType } from '@repo/database';
import Image from 'next/image';

export enum MoodCardSize {
  Regular = 'regular',
  Large = 'large',
}

interface MoodCardProps {
  size?: MoodCardSize;
  moodType: MoodType;
  createdAt?: string;
  isSelected?: boolean;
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
    container:
      'flex-col rounded-4xl items-center gap-2 w-[252px] h-[242px] justify-center',
    moodText: 'text-heading',
    timeText: '',
    emoji: 'size-16',
  },
};

export default function MoodCard({
  moodType,
  createdAt,
  size = MoodCardSize.Regular,
  isSelected = false,
  onClick,
}: MoodCardProps) {
  const theme = sizeTheme[size];

  return (
    <button
      onClick={onClick}
      className={`group flex ${theme.container} bg-white cursor-pointer hover:bg-[#C2C0FA80] transition-colors border-2 ${isSelected ? 'border-lavender-300' : 'border-transparent'}`}
    >
      <div
        className={`relative ${theme.emoji} group-hover:brightness-75 transition-all`}
      >
        <Image
          src={`/emojis/${moodType.toLowerCase()}.png`}
          alt={`mood emoji ${moodType.toLowerCase()}`}
          fill
        />
      </div>
      <div className="flex flex-col gap-1">
        <span className={theme.moodText}>{moodType}</span>
        {createdAt && <span className={theme.timeText}>{createdAt}</span>}
      </div>
    </button>
  );
}
