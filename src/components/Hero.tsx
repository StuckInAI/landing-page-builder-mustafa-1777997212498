import { ArrowRight, Play, Star } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className={styles.section}>
      <div className={styles.glow} />
      <div className={styles.gridPattern} />

      <div className={styles.container}>
        <div className={styles.badge}>
          <Star size={12} fill="currentColor" />
          <span>Trusted by 10,000+ teams worldwide</span>
        </div>

        <h1 className={styles.heading}>
          Build the Future,
          <br />
          <span className={styles.gradient}>Ship Faster.</span>
        </h1>

        <p className={styles.subheading}>
          Luminary gives your team the superpowers to design, build, and launch
          exceptional products — without the friction.
        </p>

        <div className={styles.actions}>
          <button
            className={styles.primary}
            onClick={() => handleScroll('#pricing')}
          >
            Start for Free
            <ArrowRight size={18} />
          </button>
          <button className={styles.secondary}>
            <div className={styles.playIcon}>
              <Play size={14} fill="currentColor" />
            </div>
            Watch Demo
          </button>
        </div>

        <div className={styles.social}>
          <div className={styles.avatars}>
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className={styles.avatar} style={{ '--i': i } as React.CSSProperties} />
            ))}
          </div>
          <div className={styles.socialText}>
            <div className={styles.stars}>
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={14} fill="#ffa947" color="#ffa947" />
              ))}
            </div>
            <span>4.9/5 from 2,000+ reviews</span>
          </div>
        </div>

        <div className={styles.heroCard}>
          <div className={styles.cardHeader}>
            <div className={styles.cardDots}>
              <span className={styles.dot} style={{ background: '#ff5f57' }} />
              <span className={styles.dot} style={{ background: '#febc2e' }} />
              <span className={styles.dot} style={{ background: '#28c840' }} />
            </div>
            <span className={styles.cardTitle}>luminary.app — Dashboard</span>
          </div>
          <div className={styles.cardBody}>
            <div className={styles.sidebar}>
              {['Overview', 'Projects', 'Analytics', 'Team', 'Settings'].map((item) => (
                <div
                  key={item}
                  className={clsxLocal(styles.sidebarItem, item === 'Overview' ? styles.sidebarActive : undefined)}
                >
                  <div className={styles.sidebarDot} />
                  {item}
                </div>
              ))}
            </div>
            <div className={styles.mainContent}>
              <div className={styles.statGrid}>
                {[
                  { label: 'Active Projects', value: '48', color: '#6c63ff' },
                  { label: 'Team Members', value: '124', color: '#43d9ad' },
                  { label: 'Deployments', value: '1,284', color: '#ffa947' },
                  { label: 'Uptime', value: '99.9%', color: '#ff6584' },
                ].map((stat) => (
                  <div key={stat.label} className={styles.statCard}>
                    <div className={styles.statValue} style={{ color: stat.color }}>{stat.value}</div>
                    <div className={styles.statLabel}>{stat.label}</div>
                  </div>
                ))}
              </div>
              <div className={styles.chartArea}>
                <div className={styles.chartBars}>
                  {[40, 65, 50, 80, 55, 90, 70, 85, 60, 95, 75, 100].map((h, i) => (
                    <div
                      key={i}
                      className={styles.bar}
                      style={{ height: `${h}%`, '--delay': `${i * 0.05}s` } as React.CSSProperties}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function clsxLocal(...classes: (string | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}
