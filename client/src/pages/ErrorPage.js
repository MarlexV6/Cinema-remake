import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../styles/ErrorPage.module.scss';

const ErrorPage = () => (
  <div className={styles.page}>
    <span className={styles.code}>404</span>
    <h1 className={styles.title}>Страница не найдена</h1>
    <p className={styles.text}>
      Возможно, ссылка устарела или была введена с ошибкой
    </p>
    <Link to="/" className={styles.homeLink}>На главную</Link>
  </div>
);

export default ErrorPage;