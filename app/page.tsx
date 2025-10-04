
import CardContainer from '@/components/cardContainer';
import styles from './page.module.css';
import Link from 'next/link';

export default function Home() {
  return (
    <div className={styles.page}>
      <h1 className={styles.container_title}>our services</h1>
      <CardContainer />
    </div>
  );
}
