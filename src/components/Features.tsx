import { Zap, Shield, BarChart3, Users, Code2, Globe } from 'lucide-react';
import styles from './Features.module.css';
import type { Feature } from '@/types';

const features: Feature[] = [
  {
    id: 'speed',
    icon: 'Zap',
    title: 'Blazing Fast Deployments',
    description: 'Deploy your applications in seconds with our edge-powered infrastructure. Zero downtime, instant rollbacks.',
    color: '#ffa947',
  },
  {
    id: 'security',
    icon: 'Shield',
    title: 'Enterprise-Grade Security',
    description: 'SOC 2 Type II certified with end-to-end encryption. Your code and data are always protected.',
    color: '#43d9ad',
  },
  {
    id: 'analytics',
    icon: 'BarChart3',
    title: 'Real-Time Analytics',
    description: 'Deep insights into performance, usage, and user behavior. Make data-driven decisions effortlessly.',
    color: '#6c63ff',
  },
  {
    id: 'team',
    icon: 'Users',
    title: 'Team Collaboration',
    description: 'Seamless workflows for teams of any size. Review, comment, and ship together in real-time.',
    color: '#ff6584',
  },
  {
    id: 'api',
    icon: 'Code2',
    title: 'Powerful API & SDKs',
    description: 'First-class developer experience with REST, GraphQL, and WebSocket APIs. SDKs in 12+ languages.',
    color: '#a855f7',
  },
  {
    id: 'global',
    icon: 'Globe',
    title: 'Global Edge Network',
    description: 'Serve your users from 200+ locations worldwide with sub-50ms response times, guaranteed.',
    color: '#38bdf8',
  },
];

const iconMap: Record<string, React.ReactNode> = {
  Zap: <Zap size={24} />,
  Shield: <Shield size={24} />,
  BarChart3: <BarChart3 size={24} />,
  Users: <Users size={24} />,
  Code2: <Code2 size={24} />,
  Globe: <Globe size={24} />,
};

export default function Features() {
  return (
    <section id="features" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.pill}>Features</div>
          <h2 className={styles.title}>Everything you need to ship</h2>
          <p className={styles.subtitle}>
            One platform to build, deploy, and scale modern applications.
            No duct tape required.
          </p>
        </div>

        <div className={styles.grid}>
          {features.map((f) => (
            <div key={f.id} className={styles.card}>
              <div
                className={styles.iconWrap}
                style={{ background: `${f.color}18`, color: f.color }}
              >
                {iconMap[f.icon]}
              </div>
              <h3 className={styles.cardTitle}>{f.title}</h3>
              <p className={styles.cardDesc}>{f.description}</p>
              <div className={styles.cardFooter}>
                <span className={styles.learnMore} style={{ color: f.color }}>Learn more →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
