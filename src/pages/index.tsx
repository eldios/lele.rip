import Head from 'next/head';
import { type ComponentType, useEffect, useRef, useState } from 'react';
import config from '../../config.json';
import { AsciiField } from '../components/AsciiField';
import {
  CvIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from '../components/Icons';
import { Pipeline } from '../components/Pipeline';
import { Terminal } from '../components/Terminal';
import styles from '../styles/home.module.css';

const title = 'Emanuele “Lele” Calo';
const summary =
  'I bring order to chaotic startup infrastructure: hands-on in the terminal, accountable for decisions, turning fragile ops into automated platforms.';

const SCRAMBLE_GLYPHS = '▓▒░/#*+=-<>';

interface LinkItem {
  label: string;
  href: string;
  description?: string;
  Icon: ComponentType<{ className?: string }>;
}

const links: LinkItem[] = [
  {
    label: 'CV',
    href: config.resume_url,
    description: 'CV (PDF)',
    Icon: CvIcon,
  },
  {
    label: config.email,
    href: `mailto:${config.email}`,
    description: `Email ${config.email}`,
    Icon: MailIcon,
  },
  {
    label: 'LinkedIn',
    href: `https://www.linkedin.com/in/${config.social.linkedin}/`,
    description: 'LinkedIn profile',
    Icon: LinkedInIcon,
  },
  {
    label: 'GitHub',
    href: `https://github.com/${config.social.github}/`,
    description: 'GitHub profile',
    Icon: GitHubIcon,
  },
];

const roles = [
  'Head of Infrastructure',
  'Staff Engineer',
  'VP Infra',
  'Fractional CTO',
];

const ActionButton = ({ label, href, description, Icon }: LinkItem) => {
  const [displayLabel, setDisplayLabel] = useState(label);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => window.clearInterval(timerRef.current);
  }, []);

  const triggerScramble = () => {
    if (
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    window.clearInterval(timerRef.current);
    let step = 0;
    const total = 5;
    timerRef.current = window.setInterval(() => {
      step += 1;
      if (step >= total) {
        setDisplayLabel(label);
        window.clearInterval(timerRef.current);
        return;
      }
      const next = label
        .split('')
        .map((ch, idx) => {
          if (ch === ' ' || ch === '@' || ch === '.' || idx < step * 3) {
            return ch;
          }
          return SCRAMBLE_GLYPHS[(idx + step) % SCRAMBLE_GLYPHS.length];
        })
        .join('');
      setDisplayLabel(next);
    }, 26);
  };

  return (
    <a
      href={href}
      aria-label={description || label}
      onPointerEnter={triggerScramble}
    >
      <span className={styles.bracket} aria-hidden="true">
        [
      </span>
      <Icon className={styles.btnIcon} />
      <span>{displayLabel}</span>
      <span className={styles.bracket} aria-hidden="true">
        ]
      </span>
    </a>
  );
};

const IndexPage = () => {
  const [heroTitle, setHeroTitle] = useState(title);

  useEffect(() => {
    if (
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    let step = 0;
    const total = 10;
    const id = window.setInterval(() => {
      step += 1;
      if (step >= total) {
        setHeroTitle(title);
        window.clearInterval(id);
        return;
      }
      const revealed = Math.floor((step / total) * title.length);
      const decoded = title
        .split('')
        .map((ch, idx) => {
          if (ch === ' ' || idx < revealed) return ch;
          return SCRAMBLE_GLYPHS[(idx + step) % SCRAMBLE_GLYPHS.length];
        })
        .join('');
      setHeroTitle(decoded);
    }, 34);
    return () => window.clearInterval(id);
  }, []);

  return (
    <>
      <Head>
        <title>{title} | Infrastructure &amp; Platform</title>
        <meta name="description" content={summary} />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </Head>

      <main className={styles.home}>
        <AsciiField />

        <div className={styles.layout}>
          <article
            className={styles.profile}
            aria-labelledby="profile-name"
            data-safe-zone
          >
            <header>
              <p className={styles.hostRow}>
                <a className={styles.host} href={`mailto:${config.email}`}>
                  <span>{config.ps1_username}</span>@{config.ps1_hostname}
                </a>
              </p>
              <h1 id="profile-name" aria-label={title}>
                {heroTitle}
              </h1>
              <p className={styles.headline}>
                <span className={styles.headlineGroup}>
                  Hands-on Infra &amp;
                </span>{' '}
                <span className={styles.headlineGroup}>
                  Platform Leader <span>for Startups</span>
                </span>
              </p>
              <p className={styles.summary}>{summary}</p>
            </header>

            <dl className={styles.facts}>
              <div>
                <dt>Current</dt>
                <dd>
                  <strong className={styles.current}>
                    Head of Infrastructure
                  </strong>{' '}
                  at <strong>Oh</strong>
                </dd>
              </div>
              <div>
                <dt>Previous</dt>
                <dd>
                  <ul className={styles.previous} role="list">
                    <li>
                      Head of Infra at <strong>Linera</strong>,{' '}
                      <strong>Switchboard</strong>
                    </li>
                    <li>
                      Core SRE at <strong>Kraken</strong>
                    </li>
                  </ul>
                </dd>
              </div>
              <div>
                <dt>Stack</dt>
                <dd>
                  <ul className={styles.stack} role="list">
                    {config.profile_stack.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                    <li className={styles.experience}>(20+ yrs)</li>
                  </ul>
                </dd>
              </div>
              <div>
                <dt>Open to</dt>
                <dd>
                  <ul className={styles.roles} role="list">
                    {roles.map((role) => (
                      <li key={role}>{role}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>

            <nav className={styles.links} aria-label="CV and contact">
              {links.map((item) => (
                <ActionButton key={item.href} {...item} />
              ))}
            </nav>
          </article>

          <div className={styles.pipelineSlot} data-safe-zone>
            <Pipeline />
          </div>

          <div className={styles.terminalSlot} data-safe-zone>
            <Terminal />
          </div>
        </div>
      </main>
    </>
  );
};

export default IndexPage;
