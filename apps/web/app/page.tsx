import { api } from './lib/api';
import { Mood } from '@repo/database';
import MoodContainer from './components/mood/mood-container';

export default async function Home() {
  const moods = await api<Mood[]>('/moods');

  const latestMood = moods[0];

  return (
    latestMood && (
      <div className="flex h-screen">
        <main className="flex-1 flex flex-col items-center justify-center p-8">
          {/* <SocketConnection /> */}
          {/* <ol>
          <li>The message: {message}</li>
          <li>Latest mood: {moods[0]?.type}</li>
        </ol> */}
          <MoodContainer
            mood={{ id: 1, type: 'Excited', createdAt: new Date() }}
          />
        </main>
        <footer className="p-4"></footer>
      </div>
    )
  );
}
