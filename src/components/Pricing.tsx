import { useState } from 'react';
import { Check, X } from 'lucide-react';
import clsx from 'clsx';
import styles from './Pricing.module.css';
import type { PricingPlan } from '@/types';

const plans: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 0,
    yearlyPrice: 0,
    description: 'Perfect for side projects and personal portfolios.',
    highlighted: false,
    features: [
      '3 projects',
      '100GB bandwidth/mo',
      '1 team member',
      'Community support',
      'Basic analytics',
      'Custom domains',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 29,
    yearlyPrice: 23,
    description: 'For growing teams shipping production apps.',
    highlighted: true,
    badge: 'Most Popular',
    features: [
      'Unlimited projects',
      '1TB bandwidth/mo',
      'Up to 10 members',
      'Priority support',
      'Advanced analytics',
      'Custom domains',
      'Preview environments',
      'Zero-downtime deploys',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 99,
    yearlyPrice: 79,
    description: 'For large teams with enterprise requirements.',
    highlighted: false,
    features: [
      'Unlimited everything',
      'Custom bandwidth',
      'Unlimited members',
      '24/7 dedicated support',
      'Custom analytics',
      'Custom domains',
      'SSO & SAML',
      'SLA guarantee',
      'Audit logs',
    ],
  },
];

const maxFeatures = Math.max(...plans.map((p) => p.features.length));

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.pill}>Pricing</div>
          <h2 className={styles.title}>Simple, transparent pricing</h2>
          <p className={styles.subtitle}>
            Start free, scale as you grow. No hidden fees, no surprises.
          </p>

          <div className={styles.toggle}>
            <span className={clsx(styles.toggleLabel, !yearly && styles.toggleActive)}>Monthly</span>
            <button
              className={clsx(styles.toggleBtn, yearly && styles.toggleBtnOn)}
              onClick={() => setYearly(!yearly)}
              aria-label="Toggle billing period"
            >
              <span className={clsx(styles.toggleThumb, yearly && styles.toggleThumbOn)} />
            </button>
            <span className={clsx(styles.toggleLabel, yearly && styles.toggleActive)}>
              Yearly
              <span className={styles.saveBadge}>Save 20%</span>
            </span>
          </div>
        </div>

        <div className={styles.grid}>
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={clsx(styles.card, plan.highlighted && styles.highlighted)}
            >
              {plan.badge && (
                <div className={styles.badge}>{plan.badge}</div>
              )}

              <div className={styles.planHeader}>
                <h3 className={styles.planName}>{plan.name}</h3>
                <p className={styles.planDesc}>{plan.description}</p>
              </div>

              <div className={styles.priceRow}>
                <span className={styles.currency}>$</span>
                <span className={styles.price}>
                  {yearly ? plan.yearlyPrice : plan.price}
                </span>
                <span className={styles.period}>/mo</span>
              </div>
              {yearly && plan.price > 0 && (
                <div className={styles.billedAnnually}>
                  Billed annually (${plan.yearlyPrice * 12}/yr)
                </div>
              )}

              <button
                className={clsx(styles.planBtn, plan.highlighted && styles.planBtnHighlighted)}
              >
                {plan.price === 0 ? 'Get Started Free' : 'Start Free Trial'}
              </button>

              <div className={styles.divider} />

              <ul className={styles.featureList}>
                {Array.from({ length: maxFeatures }).map((_, i) => {
                  const feature = plan.features[i];
                  return (
                    <li key={i} className={clsx(styles.featureItem, !feature && styles.missing)}>
                      {feature ? (
                        <Check size={16} className={styles.checkIcon} />
                      ) : (
                        <X size={16} className={styles.crossIcon} />
                      )}
                      <span>{feature || '—'}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
