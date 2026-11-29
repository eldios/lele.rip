import React from 'react';
import { History as HistoryInterface } from './interface';
import { Ps1 } from '../Ps1';
import styles from '../../styles/home.module.css';

export const History: React.FC<{ history: Array<HistoryInterface> }> = ({
  history,
}) => {
  return (
    <>
      {history.map((entry: HistoryInterface, index: number) => (
        <div key={entry.command + index}>
          <div className={styles.entry}>
            <Ps1 />
            <span>{entry.command}</span>
          </div>

          <p className={styles.output}>{entry.output}</p>
        </div>
      ))}
    </>
  );
};

export default History;
