import React from 'react';
import styles from '../styles/MenuToggle.module.scss';

const MenuToggle = ({ onClick, isOpen }) => (
  <button
    id="quick-menu"
    type="button"
    aria-label={isOpen ? 'Закрыть меню' : 'Открыть меню'}
    className={`${styles.toggle} ${isOpen ? styles.toggleOpen : ''}`}
    onClick={onClick}
  >
    <span className={styles.bar} />
    <span className={styles.bar} />
    <span className={styles.bar} />
  </button>
);

export default MenuToggle;