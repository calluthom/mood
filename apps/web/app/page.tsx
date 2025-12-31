import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import Image from 'next/image';
import styles from './page.module.css';
import { api } from './lib/api';
import Lottie from './components/lottie/lottie';

export default async function Home() {
  const message = await api<string>('');
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <ol>
          <li>The message: {message}</li>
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
