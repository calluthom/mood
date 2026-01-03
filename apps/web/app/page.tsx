import { api } from './lib/api';
import { Mood } from '@repo/database';
import MoodContainer from './components/mood/current-mood';
import { MoodProvider } from './providers/mood-provider';
import MoodSideBar from './components/mood/mood-side-bar';
import { getMoods } from './lib/mood-api';

export default async function Home() {
  const moods = await getMoods();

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
