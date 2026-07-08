import React from 'react';
import styles from '../styles/SessionCard.module.scss';

const SessionCard = ({ session }) => (
  <div className={styles.card}>
    <div className={`${styles.cell} ${styles.cinema}`}>
      <span className={styles.cellLabel}>Кинотеатр</span>
      {session.cinema}
    </div>
    <div className={`${styles.cell} ${styles.date}`}>
      <span className={styles.cellLabel}>Дата</span>
      {session.date}
    </div>
    <div className={`${styles.cell} ${styles.time}`}>
      <span className={styles.cellLabel}>Время</span>
      {session.time}
    </div>
  </div>
);

export default SessionCard;