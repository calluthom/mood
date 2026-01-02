import { api } from './lib/api';
import { Mood } from '@repo/database';
import MoodContainer from './components/mood/mood-container';
import { MoodProvider } from './providers/mood-provider';

export default async function Home() {
  const moods = await api<Mood[]>('/moods');

  return (
    <MoodProvider initialMoods={moods}>
      <div className="flex h-screen">
        <main className="flex-1 flex flex-col items-center justify-center p-8">
          <MoodContainer />
        </main>
        <footer className="p-4"></footer>
      </div>
    </MoodProvider>
  );
}
