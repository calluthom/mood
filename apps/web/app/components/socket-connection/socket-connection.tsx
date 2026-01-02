'use client';

import { useEffect, useState } from 'react';
import { useSocket } from '../../hooks/useSocket';
import { Mood } from '@repo/database';

export default function SocketConnection() {
  const { socket, isConnected } = useSocket();
  const [latestMood, setLatestMood] = useState<Mood | null>(null);

  useEffect(() => {
    if (!socket) return;

    socket.on('moodCreated', (mood: Mood) => {
      setLatestMood(mood);
    });

    return () => {
      socket.off('moodCreated');
    };
  }, [socket]);

  return (
    <div>
      <p>Socket: {isConnected ? 'Connected' : 'Disconnected'}</p>
      {latestMood && <p>New mood received: {latestMood.type}</p>}
    </div>
  );
}
