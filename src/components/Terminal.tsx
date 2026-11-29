import { useEffect, useRef, useState } from 'react';
import styles from '../styles/home.module.css';
import { shell } from '../utils/shell';
import { History } from './history/History';
import { useHistory } from './history/hook';
import { Input } from './input';

const suggestions = ['cv', 'stack', 'sudo', 'vim', 'emacs'];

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
          <span>try:</span>
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              disabled={running}
              onClick={() => void runCommand(suggestion)}
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
