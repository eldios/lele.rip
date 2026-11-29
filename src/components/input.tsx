import React from 'react';
import { commandExists } from '../utils/commandExists';
import { handleTabCompletion } from '../utils/tabCompletion';
import { Ps1 } from './Ps1';
import styles from '../styles/home.module.css';
import type { History } from './history/interface';

interface InputProps {
  command: string;
  history: History[];
  lastCommandIndex: number;
  setCommand: (command: string) => void;
  setLastCommandIndex: (index: number) => void;
  clearHistory: () => void;
  runCommand: (command: string) => Promise<void>;
}

export const Input = ({
  command,
  history,
  lastCommandIndex,
  setCommand,
  setLastCommandIndex,
  clearHistory,
  runCommand,
}: InputProps) => {
  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'c' && event.ctrlKey) {
      event.preventDefault();
      setCommand('');
      setLastCommandIndex(0);
    }

    if (event.key === 'l' && event.ctrlKey) {
      event.preventDefault();
      clearHistory();
      setLastCommandIndex(0);
    }

    if (
      event.key === 'Tab' &&
      !event.shiftKey &&
      handleTabCompletion(command, setCommand)
    ) {
      event.preventDefault();
    }

    const commands = history.map(({ command }) => command).filter(Boolean);

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!commands.length) {
        return;
      }
      const index: number = lastCommandIndex + 1;
      if (index <= commands.length) {
        setLastCommandIndex(index);
        setCommand(commands[commands.length - index]);
      }
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!commands.length) {
        return;
      }
      const index: number = lastCommandIndex - 1;
      if (index > 0) {
        setLastCommandIndex(index);
        setCommand(commands[commands.length - index]);
      } else {
        setLastCommandIndex(0);
        setCommand('');
      }
    }
  };

  const onChange = ({
    target: { value },
  }: React.ChangeEvent<HTMLInputElement>) => {
    setCommand(value);
  };

  return (
    <form
      className={styles.prompt}
      onSubmit={(event) => {
        event.preventDefault();
        void runCommand(command);
      }}
    >
      <label htmlFor="prompt" aria-hidden="true">
        <Ps1 />
      </label>

      <input
        id="prompt"
        type="text"
        aria-label="Terminal command"
        placeholder="type help"
        data-invalid={Boolean(command && !commandExists(command))}
        value={command}
        onChange={onChange}
        onKeyDown={onKeyDown}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck="false"
      />
    </form>
  );
};

export default Input;
