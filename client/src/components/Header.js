import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import MenuToggle from './MenuToggle';
import { useAuth } from '../context/AuthContext';
import styles from '../styles/Header.module.scss';

const PUBLIC_NAV = [
  { to: '/', label: 'Главная' },
  { to: '/movies', label: 'Все фильмы' },
  { to: '/tags', label: 'Жанры' },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        event.target.id !== 'quick-menu'
      ) {
        closeMenu();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    closeMenu();
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    closeMenu();
  };

  return (
    <>
      <MenuToggle onClick={toggleMenu} isOpen={isOpen} />
      <header
        ref={menuRef}
        className={`${styles.header} ${isOpen ? styles.open : ''}`}
      >
        <div className={styles.menuContent}>
          <Link to="/" className={styles.logo} onClick={closeMenu}>
            <span className={styles.logoMark}>C</span>
            <span className={styles.logoText}>
              <span className={styles.logoTitle}>CINEMA</span>
              <span className={styles.logoSub}>Заславль</span>
            </span>
          </Link>

          <ul className={styles.nav}>
            {PUBLIC_NAV.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  onClick={closeMenu}
                  className={`${styles.navLink} ${location.pathname === to ? styles.navLinkActive : ''}`}
                >
                  {label}
                </Link>
              </li>
            ))}
            {isAuthenticated ? (
              <>
                <li>
                  <span className={styles.userName}>{user.name}</span>
                </li>
                <li>
                  <button type="button" className={styles.logoutBtn} onClick={handleLogout}>
                    Выйти
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link
                    to="/registration"
                    onClick={closeMenu}
                    className={`${styles.navLink} ${location.pathname === '/registration' ? styles.navLinkActive : ''}`}
                  >
                    Регистрация
                  </Link>
                </li>
                <li>
                  <Link
                    to="/entry"
                    onClick={closeMenu}
                    className={`${styles.navLink} ${location.pathname === '/entry' ? styles.navLinkActive : ''}`}
                  >
                    Вход
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </header>
    </>
  );
};

export default Header;