import styles from '@/app/ui/styles/natal.module.css';

import { buenard } from '../ui/fonts';

export default function Natal() {
  return (
    <article className={`${styles.natal} ${buenard.className} antialiased`}>
      <form className={styles['natal-form']}>
        <h1 className={styles['natal-title']}>Данные рождения</h1>
        <div className={styles['natal-item-wrapper']}>
          <label>Имя</label>
          <input className={styles['natal-input']} />
        </div>
        <div className={styles['natal-item-wrapper']}>
          <label>Место рождения</label>
          <input className={styles['natal-input']} placeholder="Поиск по названию..." />
        </div>
        <div className={styles['natal-wrapper']}>
          <div className={styles['natal-item-wrapper']}>
            <label>Ширина</label>
            <input className={styles['natal-input']} placeholder="ХХ.ХХХХХХ" />
          </div>
          <div className={styles['natal-item-wrapper']}>
            <label>Долгота</label>
            <input className={styles['natal-input']} placeholder="ХХ.ХХХХХХ" />
          </div>
        </div>
        <div>
          <label className={styles['natal-checkbox-label']}>
            <input type="checkbox" /> Ввести координаты
          </label>
        </div>
        <div className={styles['natal-item-wrapper']}>
          <label>Дата рождения</label>
          <input className={styles['natal-input']} />
        </div>
        <div className={styles['natal-wrapper']}>
          <div className={styles['natal-item-wrapper']}>
            <label>Время рождения</label>
            <input className={styles['natal-input']} />
          </div>
          <div className={styles['natal-item-wrapper']}>
            <label>Часовой пояс</label>
            <input className={styles['natal-input']} />
          </div>
        </div>
        <button type="submit" className={styles['natal-button']}>
          Рассчитать
        </button>
      </form>
    </article>
  );
}
