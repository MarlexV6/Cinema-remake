import React from 'react';
import styles from '../styles/Button.module.scss';  // стили создадим ниже

const Button = ({ children, onClick, className, type = 'button' }) => {
  return (
    <button
      type={type}
      className={`${styles.button} ${className || ''}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;