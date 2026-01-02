'use client';

import { DotLottie } from '@lottiefiles/dotlottie-react';
import { MoodType } from '@repo/database';
import Image from 'next/image';
import { useMemo } from 'react';
import Lottie from '../lottie/lottie';

interface MoodContainerProps {
  moodType: MoodType;
}
export default function MoodContainer({ moodType }: MoodContainerProps) {
  const getBackground = useMemo(() => {
    switch (moodType) {
      case 'Pleasant':
        return (
          <Image src="/backgrounds/pleasant.svg" alt="pleasant background" />
        );
      case 'Excited':
        return (
          <Image src="/backgrounds/excited.svg" alt="excited background" />
        );
      case 'Sad':
        return <Image src="/backgrounds/sad.svg" alt="sad background" />;
    }
  }, [moodType]);

  const getEmojiLottie = useMemo(() => {
    switch (moodType) {
      case 'Pleasant':
        return (
          <Lottie
            src="/emojis/pleasant.lottie"
            loop
            autoplay
            style={{ height: 200, width: 200 }}
          />
        );
      case 'Excited':
        return (
          <Lottie
            src="/emojis/excited.lottie"
            loop
            autoplay
            style={{ height: 200, width: 200 }}
          />
        );
      case 'Sad':
        return (
          <Lottie
            src="/emojis/sad.lottie"
            loop
            autoplay
            style={{ height: 200, width: 200 }}
          />
        );
    }
  }, []);
}
