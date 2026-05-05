import { ArrowRight, Sparkles } from 'lucide-react';
import styles from './Cta.module.css';

export default function Cta() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className={styles.section}>
      <div className={styles.glow} />
      <div className={styles.container}>
        <div className={styles.icon}>
          <Sparkles size={28} />
        </div>
        <h2 className={styles.title}>
          Start building something
          <br />
          <span className={styles.gradient}>extraordinary today.</span>
        </h2>
        <p className={styles.subtitle}>
          Join 50,000+ developers and teams who ship faster with Luminary.
          No credit card required.
        </p>
        <div className={styles.actions}>
          <button
            className={styles.primary}
            onClick={() => handleScroll('#pricing')}
          >
            Get Started Free
            <ArrowRight size={18} />
          </button>
          <button className={styles.secondary}>
            Talk to Sales
          </button>
        </div>
        <p className={styles.note}>
          Free plan available · No credit card needed · Cancel anytime
        </p>
      </div>
    </section>
  );
}
