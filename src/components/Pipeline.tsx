import { useEffect, useState } from 'react';
import styles from '../styles/home.module.css';

const SPINNER = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];

const BUS_FRAMES = [
  '●━━━━┴────────┴────────┴───>',
  '●────┴━━━─────┴────────┴───>',
  '●────┴────────┴━━━─────┴───>',
  '●────┴────────┴────────┴━━━>',
];

export const Pipeline = () => {
  const [phase, setPhase] = useState(0);
  const [boosted, setBoosted] = useState(false);

  useEffect(() => {
    const reduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const intervalMs = boosted ? 95 : 220;
    const id = window.setInterval(() => {
      setPhase((p) => (p + 1) % 40);
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [boosted]);

  useEffect(() => {
    let timeoutId: number | undefined;
    const onBoost = () => {
      setBoosted(true);
      window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => setBoosted(false), 900);
    };
    window.addEventListener('lele:boost', onBoost);
    return () => {
      window.removeEventListener('lele:boost', onBoost);
      window.clearTimeout(timeoutId);
    };
  }, []);

  const spin = SPINNER[phase % SPINNER.length];
  const intakeRow = phase % 3;
  const bus = BUS_FRAMES[phase % BUS_FRAMES.length];
  const activeOutcome = Math.floor((phase % 12) / 4);

  return (
    <figure
      className={styles.pipeline}
      data-boosted={boosted || undefined}
      onPointerEnter={() => setBoosted(true)}
      onPointerLeave={() => setBoosted(false)}
    >
      <figcaption className="sr-only">
        Linux, Kubernetes and Argo CD turn fragile deploys, tribal knowledge,
        nighttime incidents and slow releases into an automated platform.
      </figcaption>
      <pre className={styles.noise} aria-hidden="true">
        <span data-flicker={phase % 7 === 0 || undefined}>!</span>
        {' fragile deploys   '}
        <span data-flicker={phase % 5 === 2 || undefined}>?</span>
        {' tribal ops\n'}
        {'  '}
        <span data-flicker={phase % 6 === 3 || undefined}>~</span>
        {' 3am fires    '}
        <span data-flicker={phase % 8 === 1 || undefined}>#</span>
        {' slow releases'}
      </pre>
      <pre className={styles.flow} aria-hidden="true">
        {intakeRow === 0
          ? '     ▾        ▾        ▾\n'
          : '     ╲        │        ╱\n'}
        {intakeRow === 1
          ? '  ░▒▓▓▓━━─────┼────━━▓▓▓▒░\n'
          : '  ░▒▓▓▓───────┼──────▓▓▓▒░\n'}
        {intakeRow === 2 ? '              ▾' : '              │'}
      </pre>
      <div className={styles.engine} aria-hidden="true">
        <strong>
          <em className={styles.spinner}>{spin}</em> LINUX · K8S · ARGOCD
        </strong>
        <span>platform automation</span>
      </div>
      <pre className={styles.flow} aria-hidden="true">
        {intakeRow === 0 ? '              ▾\n' : '              │\n'}
        {'  ░▒▓▓▓───────┼──────▓▓▓▒░\n'}
        {intakeRow === 2
          ? '     ▾        ▾        ▾'
          : '     ╱        │        ╲'}
      </pre>
      <pre className={styles.arrow} aria-hidden="true">
        {bus}
      </pre>
      <ul className={styles.outcomes} role="list">
        <li data-lit={activeOutcome === 0 || undefined}>reproducible GitOps</li>
        <li data-lit={activeOutcome === 1 || undefined}>
          boringly reliable prod
        </li>
        <li data-lit={activeOutcome === 2 || undefined}>
          devs shipping fearless
        </li>
      </ul>
    </figure>
  );
};
