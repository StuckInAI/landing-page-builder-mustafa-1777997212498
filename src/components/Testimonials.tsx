import { Star, Quote } from 'lucide-react';
import styles from './Testimonials.module.css';
import type { Testimonial } from '@/types';

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'CTO',
    company: 'NovaTech',
    avatar: 'SC',
    quote: 'Luminary transformed how our team ships code. We went from weekly deploys to multiple deployments per day. The DX is unparalleled.',
    rating: 5,
  },
  {
    id: '2',
    name: 'Marcus Williams',
    role: 'Lead Engineer',
    company: 'Pulse Labs',
    avatar: 'MW',
    quote: 'The global edge network alone is worth the price. Our API latency dropped by 60% overnight. Customers noticed immediately.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Elena Sokolova',
    role: 'VP of Product',
    company: 'Vantage',
    avatar: 'ES',
    quote: 'We evaluated 6 platforms before choosing Luminary. The analytics and team collaboration features sealed the deal. Best decision we made.',
    rating: 5,
  },
  {
    id: '4',
    name: 'James Park',
    role: 'Founder',
    company: 'Drift Studio',
    avatar: 'JP',
    quote: 'As a solo founder, I needed a platform that could scale with me. Luminary grew from my MVP to handling 1M users without a hiccup.',
    rating: 5,
  },
  {
    id: '5',
    name: 'Priya Sharma',
    role: 'DevOps Engineer',
    company: 'Nexus AI',
    avatar: 'PS',
    quote: 'The zero-downtime deploys and instant rollbacks have saved us from countless production incidents. I sleep much better now.',
    rating: 5,
  },
  {
    id: '6',
    name: 'David Okafor',
    role: 'Engineering Manager',
    company: 'Meridian',
    avatar: 'DO',
    quote: "Our team's productivity doubled after switching. The seamless GitHub integration and preview environments are game-changers.",
    rating: 5,
  },
];

const avatarColors = [
  '#6c63ff', '#43d9ad', '#ff6584', '#ffa947', '#a855f7', '#38bdf8',
];

export default function Testimonials() {
  return (
    <section id="testimonials" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.pill}>Testimonials</div>
          <h2 className={styles.title}>Loved by developers worldwide</h2>
          <p className={styles.subtitle}>
            Don't just take our word for it — hear from the teams building on Luminary.
          </p>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <div key={t.id} className={styles.card}>
              <Quote size={20} className={styles.quoteIcon} />
              <p className={styles.quote}>{t.quote}</p>
              <div className={styles.stars}>
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} fill="#ffa947" color="#ffa947" />
                ))}
              </div>
              <div className={styles.author}>
                <div
                  className={styles.avatar}
                  style={{ background: avatarColors[i % avatarColors.length] }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className={styles.name}>{t.name}</div>
                  <div className={styles.role}>{t.role}, {t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
