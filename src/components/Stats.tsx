import styles from './Stats.module.css';
import type { Stat } from '@/types';

const stats: Stat[] = [
  { value: '10M+', label: 'Deployments', description: 'Applications deployed globally every month' },
  { value: '99.99%', label: 'Uptime SLA', description: 'Reliability you can build a business on' },
  { value: '<50ms', label: 'Avg. Response', description: 'Delivered from our global edge network' },
  { value: '50K+', label: 'Developers', description: 'Builders who trust Luminary every day' },
];

export default function Stats() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.container}>
          {stats.map((s, i) => (
            <div key={i} className={styles.stat}>
              <div className={styles.value}>{s.value}</div>
              <div className={styles.label}>{s.label}</div>
              <div className={styles.description}>{s.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
