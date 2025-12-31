import styles from './page.module.css';
import { api } from './lib/api';
import Lottie from './components/lottie/lottie';
import { SocketConnection } from './components/socket-connection';
import { Mood } from '@repo/database';

export default async function Home() {
  const message = await api<string>('');
  const moods = await api<Mood[]>('/moods');

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <SocketConnection />
        <ol>
          <li>The message: {message}</li>
          <li>Latest mood: {moods[0]?.type}</li>
        </ol>
        <Lottie
          src="/emojis/pleasant2.lottie"
          loop
          autoplay
          style={{ height: 200, width: 200 }}
        />
      </main>
      <footer className={styles.footer}></footer>
    </div>
  );
}
