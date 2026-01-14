'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { Mood } from '@repo/database';
import { useSocket } from '../hooks/useSocket';

interface MoodContextType {
  currentMood: Mood | null;
  selectedMood: Mood | null;
  setSelectedMood: (mood: Mood) => void;
  allMoods: Mood[];
  isConnected: boolean;
}

const MoodContext = createContext<MoodContextType | null>(null);

interface MoodProviderProps {
  children: ReactNode;
  initialMoods: Mood[];
}

export function MoodProvider({ children, initialMoods }: MoodProviderProps) {
  const { socket, isConnected } = useSocket();
  const [allMoods, setAllMoods] = useState<Mood[]>(initialMoods);
  const [selectedMood, setSelectedMood] = useState<Mood | null>(initialMoods[0] ?? null);

  const currentMood = allMoods[0] ?? null;

  useEffect(() => {
    if (!socket) return;

    socket.on('moodCreated', (mood: Mood) => {
      setAllMoods((prev) => [mood, ...prev]);
      setSelectedMood(mood);
    });

    return () => {
      socket.off('moodCreated');
    };
  }, [socket]);

  return (
    <MoodContext.Provider value={{ currentMood, selectedMood, setSelectedMood, allMoods, isConnected }}>
      {children}
    </MoodContext.Provider>
  );
}

export function useMood() {
  const context = useContext(MoodContext);
  if (!context) {
    throw new Error('useMood must be used within a MoodProvider');
  }
  return context;
}
