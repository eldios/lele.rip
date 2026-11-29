import Head from 'next/head';
import config from '../../config.json';
import { Pipeline } from '../components/Pipeline';
import { Terminal } from '../components/Terminal';
import styles from '../styles/home.module.css';

const title = 'Emanuele “Lele” Calo';
const summary =
  'I bring order to chaotic startup infrastructure: hands-on in the terminal, accountable for decisions, turning fragile ops into automated platforms.';

const links = [
  { label: 'CV', href: config.resume_url, description: 'CV (PDF)' },
  { label: config.email, href: `mailto:${config.email}` },
  {
    label: 'LinkedIn',
    href: `https://www.linkedin.com/in/${config.social.linkedin}/`,
  },
  { label: 'GitHub', href: `https://github.com/${config.social.github}/` },
];

const roles = [
  'Head of Infrastructure',
  'Staff Engineer',
  'VP Infra',
  'Fractional CTO',
];

const IndexPage = () => (
  <>
    <Head>
      <title>{title} | Infrastructure &amp; Platform</title>
      <meta name="description" content={summary} />
    </Head>

    <main className={styles.home}>
      <div className={styles.signals} aria-hidden="true">
        <pre>{`?  ··································     *
   ·······························································                     !
   ········································································      #
   ···············································▒▒▒▒▒·······························
    ··················································▒▒▒▒▒▒▒▒▒▒▒▒▒▒····························       ~
                              ··········································▒▒▒▒▒▒▒▒▒▒▒▒·······················
                                                       ···························▒▒▒▒▒▒▒▒▒▒▒···················`}</pre>
      </div>
      <div className={styles.layout}>
        <article className={styles.profile} aria-labelledby="profile-name">
          <header>
            <p className={styles.host} aria-hidden="true">
              <span>lele</span>@lele.rip
            </p>
            <h1 id="profile-name">{title}</h1>
            <p className={styles.headline}>
              <span className={styles.headlineGroup}>Hands-on Infra &amp;</span>{' '}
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
            {links.map(({ label, href, description }) => (
              <a key={href} href={href} aria-label={description}>
                <span aria-hidden="true">[ </span>
                {label}
                <span aria-hidden="true"> ]</span>
              </a>
            ))}
          </nav>
        </article>

        <Pipeline />
        <Terminal />
      </div>
    </main>
  </>
);

export default IndexPage;
