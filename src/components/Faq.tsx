import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';
import styles from './Faq.module.css';

type FaqItem = {
  q: string;
  a: string;
};

const faqs: FaqItem[] = [
  {
    q: 'Is there a free plan available?',
    a: 'Yes! Our Starter plan is free forever. You can host up to 3 projects, get 100GB bandwidth per month, and use a custom domain — all without a credit card.',
  },
  {
    q: 'How do I migrate from my current provider?',
    a: 'Migration is simple. Our CLI tool imports your configuration, environment variables, and deployment history in minutes. We also offer a concierge migration service for Enterprise customers.',
  },
  {
    q: 'What frameworks are supported?',
    a: 'Luminary supports all modern frameworks including Next.js, Remix, SvelteKit, Nuxt, Astro, Vite, and plain static sites. If it outputs HTML, CSS, or JS — we can deploy it.',
  },
  {
    q: 'Can I use my own domain?',
    a: 'Absolutely. All plans including Starter support custom domains with automatic SSL certificate provisioning. Just point your DNS records to us and we handle the rest.',
  },
  {
    q: 'What does zero-downtime deployment mean?',
    a: "Zero-downtime means your users never experience interruption during a deployment. We use atomic swaps and health checks to ensure the new version is fully healthy before it receives traffic.",
  },
  {
    q: 'How does pricing work for teams?',
    a: 'Our Pro plan covers up to 10 team members. For larger teams, the Enterprise plan includes unlimited members. All members share the same resources, so there are no per-seat fees.',
  },
  {
    q: 'Do you offer an SLA?',
    a: 'Enterprise customers receive a 99.99% uptime SLA backed by financial guarantees. Our infrastructure is redundantly distributed across multiple regions to ensure reliability.',
  },
  {
    q: 'Can I cancel at any time?',
    a: 'Yes, you can cancel anytime with no questions asked. Monthly plans stop at the end of the billing cycle. Annual plans are non-refundable but you retain access until the end of the period.',
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  const toggle = (i: number) => setOpen(open === i ? null : i);

  return (
    <section id="faq" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.pill}>FAQ</div>
          <h2 className={styles.title}>Frequently asked questions</h2>
          <p className={styles.subtitle}>
            Can't find the answer you're looking for? Reach out to our support team.
          </p>
        </div>

        <div className={styles.list}>
          {faqs.map((faq, i) => (
            <div key={i} className={clsx(styles.item, open === i && styles.itemOpen)}>
              <button
                className={styles.question}
                onClick={() => toggle(i)}
              >
                <span>{faq.q}</span>
                <ChevronDown
                  size={20}
                  className={clsx(styles.chevron, open === i && styles.chevronOpen)}
                />
              </button>
              <div className={clsx(styles.answer, open === i && styles.answerOpen)}>
                <div className={styles.answerInner}>{faq.a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
