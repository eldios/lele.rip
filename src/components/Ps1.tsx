import React from 'react';
import config from '../../config.json';
import styles from '../styles/home.module.css';

export const Ps1 = () => {
  return (
    <span className={styles.promptText}>
      <span>{config.ps1_username}</span>@{config.ps1_hostname}
      <span>:{'~$'}</span>
    </span>
  );
};

export default Ps1;
