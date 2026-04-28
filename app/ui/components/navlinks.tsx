import Link from 'next/link';

import styles from '@/app/ui/styles/navlinks.module.css';

const links = [
  { title: 'Натальная карта', href: '/natal', active: true },
  { title: 'Транзит', href: '/transit', active: false },
  { title: 'Футбол', href: '/football', active: false },
];

export default function NavLinks() {
  return (
    <nav className={styles.navlinks}>
      {links.map((link) => {
        return (
          <Link
            className={`${styles['navlinks-item']} ${
              link.active === true ? styles['navlinks-item--active'] : ''
            }`}
            key={link.title}
            href={link.href}>
            {link.title}
          </Link>
        );
      })}
    </nav>
  );
}
