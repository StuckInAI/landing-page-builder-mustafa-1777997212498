import { Zap, Twitter, Github, Linkedin, Youtube } from 'lucide-react';
import styles from './Footer.module.css';

const footerLinks = [
  {
    heading: 'Product',
    links: ['Features', 'Pricing', 'Changelog', 'Roadmap', 'Status'],
  },
  {
    heading: 'Developers',
    links: ['Documentation', 'API Reference', 'CLI', 'SDKs', 'GitHub'],
  },
  {
    heading: 'Company',
    links: ['About', 'Blog', 'Careers', 'Press', 'Partners'],
  },
  {
    heading: 'Legal',
    links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security'],
  },
];

const socialIcons = [
  { Icon: Twitter, label: 'Twitter' },
  { Icon: Github, label: 'GitHub' },
  { Icon: Linkedin, label: 'LinkedIn' },
  { Icon: Youtube, label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <a href="/" className={styles.logo}>
              <Zap size={20} className={styles.logoIcon} />
              <span>Luminary</span>
            </a>
            <p className={styles.tagline}>
              The platform for modern teams to build, deploy, and scale exceptional products.
            </p>
            <div className={styles.socials}>
              {socialIcons.map(({ Icon, label }) => (
                <button key={label} className={styles.social} aria-label={label}>
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>

          <div className={styles.links}>
            {footerLinks.map((col) => (
              <div key={col.heading} className={styles.col}>
                <h4 className={styles.colHeading}>{col.heading}</h4>
                <ul className={styles.colLinks}>
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className={styles.link}>{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>© {new Date().getFullYear()} Luminary, Inc. All rights reserved.</p>
          <div className={styles.bottomLinks}>
            {['Privacy', 'Terms', 'Cookies'].map((item) => (
              <a key={item} href="#" className={styles.bottomLink}>{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
