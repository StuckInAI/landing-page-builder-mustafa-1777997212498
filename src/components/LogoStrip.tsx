import styles from './LogoStrip.module.css';

const logos = [
  'Vercel', 'Stripe', 'Notion', 'Linear', 'Figma',
  'GitHub', 'Slack', 'Salesforce', 'Atlassian', 'Twilio',
];

export default function LogoStrip() {
  return (
    <section className={styles.section}>
      <p className={styles.label}>Trusted by teams at world-class companies</p>
      <div className={styles.track}>
        <div className={styles.logos}>
          {[...logos, ...logos].map((logo, i) => (
            <div key={i} className={styles.logo}>
              <span className={styles.logoText}>{logo}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
