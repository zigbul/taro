import styles from '@/app/ui/styles/home.module.css';

import { brunoAce, buenard } from './ui/fonts';
import NavLinks from './ui/components/navlinks';

export default function Home() {
  return (
    <article className={styles.home}>
      <h1 className={`${styles['home-title']} ${brunoAce.className} antialiased`}>ASTRODOC</h1>
      <h2 className={`${styles['home-subtitle']} ${buenard.className} antialiased`}>
        новый формат астрологии
      </h2>
      <NavLinks />
    </article>
  );
}
