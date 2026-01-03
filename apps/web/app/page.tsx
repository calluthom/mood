import { api } from './lib/api';
import { Mood } from '@repo/database';
import MoodContainer from './components/mood/current-mood';
import { MoodProvider } from './providers/mood-provider';
import MoodSideBar from './components/mood/mood-side-bar';

export default async function Home() {
  const moods = await api<Mood[]>('/moods');

  return (
    <MoodProvider initialMoods={moods}>
      <div className="flex h-screen">
        <main className="flex-1 flex items-center justify-center">
          <MoodContainer />
        </main>
        <MoodSideBar />
      </div>
    </MoodProvider>
  );
}
