import { useEffect, useRef, useState } from 'react';
import styles from '../styles/home.module.css';
import { shell } from '../utils/shell';
import { BoltIcon, CvIcon } from './Icons';
import { History } from './history/History';
import { useHistory } from './history/hook';
import { Input } from './input';

const suggestions = [
  { cmd: 'cv', kind: 'doc' as const },
  { cmd: 'stack', kind: 'cmd' as const },
  { cmd: 'sudo', kind: 'fun' as const },
  { cmd: 'vim', kind: 'fun' as const },
  { cmd: 'emacs', kind: 'fun' as const },
];

export const Terminal = () => {
  const transcript = useRef<HTMLDivElement>(null);
  const [running, setRunning] = useState(false);
  const {
    history,
    command,
    setCommand,
    lastCommandIndex,
    setLastCommandIndex,
    appendHistory,
    clearHistory,
  } = useHistory([]);

  useEffect(() => {
    if (transcript.current) {
      transcript.current.scrollTop = transcript.current.scrollHeight;
    }
  }, [history]);

  const runCommand = async (value: string) => {
    if (running || !value.trim()) return;
    setRunning(true);
    setLastCommandIndex(0);
    setCommand('');
    window.dispatchEvent(new CustomEvent('lele:boost'));
    try {
      await shell(
        value,
        (output) => appendHistory(value, output),
        clearHistory,
      );
    } catch {
      appendHistory(value, 'Command failed. Try again in a moment.');
    } finally {
      setRunning(false);
    }
  };

  return (
    <section className={styles.terminal} aria-label="Interactive terminal">
      <div className={styles.transcript} role="log" ref={transcript}>
        <History history={history} />
      </div>

      <div className={styles.controls}>
        <Input
          command={command}
          history={history}
          lastCommandIndex={lastCommandIndex}
          setCommand={setCommand}
          setLastCommandIndex={setLastCommandIndex}
          clearHistory={clearHistory}
          runCommand={runCommand}
        />

        <div className={styles.suggestions}>
          <span className={styles.tryLabel}>try:</span>
          {suggestions.map(({ cmd, kind }) => (
            <button
              key={cmd}
              type="button"
              disabled={running}
              data-kind={kind}
              onClick={() => void runCommand(cmd)}
            >
              {kind === 'doc' ? (
                <CvIcon className={styles.tabIcon} />
              ) : kind === 'fun' ? (
                <BoltIcon className={styles.tabIcon} />
              ) : (
                <span className={styles.tabGlyph} aria-hidden="true">
                  &gt;
                </span>
              )}
              <span>{cmd}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
