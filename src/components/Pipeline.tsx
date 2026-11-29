import styles from '../styles/home.module.css';

export const Pipeline = () => (
  <figure className={styles.pipeline}>
    <figcaption className="sr-only">
      Linux, Kubernetes and Argo CD turn fragile deploys, tribal knowledge,
      nighttime incidents and slow releases into an automated platform.
    </figcaption>
    <pre className={styles.noise} aria-hidden="true">
      <span>!</span>
      {' fragile deploys   '}
      <span>?</span>
      {' tribal ops\n'}
      {'  '}
      <span>~</span>
      {' 3am fires    '}
      <span>#</span>
      {' slow releases'}
    </pre>
    <pre className={styles.flow} aria-hidden="true">
      {'     ╲        │        ╱\n'}
      {'  ░▒▓▓▓───────┼──────▓▓▓▒░\n'}
      {'              │'}
    </pre>
    <div className={styles.engine} aria-hidden="true">
      <strong>LINUX · K8S · ARGOCD</strong>
      <span>platform automation</span>
    </div>
    <pre className={styles.flow} aria-hidden="true">
      {'              │\n'}
      {'  ░▒▓▓▓───────┼──────▓▓▓▒░\n'}
      {'     ╱        │        ╲'}
    </pre>
    <pre className={styles.arrow} aria-hidden="true">
      {'●────┴────────┴────────┴───>'}
    </pre>
    <ul className={styles.outcomes} role="list">
      <li>reproducible GitOps</li>
      <li>boringly reliable prod</li>
      <li>devs shipping fearless</li>
    </ul>
    <pre className={styles.signalTrail} aria-hidden="true">
      {`     ··
      ···
     ░···
     ▒░··
    ─>░··
    ─>▒··
    ─>▓··
    ──>▒··
    ──>▒··
    ──>▓··
    ──>▒··
    ──>▒··
  ────>▓··
  ────>▒··
  ───>▒··
   ░▒▒░·
    ···`}
    </pre>
  </figure>
);
