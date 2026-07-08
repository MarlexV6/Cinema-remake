// components/common/Footer.jsx
import React from 'react';
import styles from '../styles/Footer.module.scss';

const Footer = () => (
  <footer className={styles.footer}>
    <p>+375 29 562 97 42</p>
    <p>maa20064@gmail.com</p>
    <a href="https://vk.com" target="_blank" rel="noopener noreferrer">ВКонтакте</a>
  </footer>
);

export default Footer;