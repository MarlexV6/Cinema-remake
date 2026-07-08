import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../styles/MovieCard.module.scss';

const MovieCard = ({ movie }) => (
  <article className={styles.card}>
    <div className={styles.posterWrap}>
      <img src={movie.poster} alt={movie.title} className={styles.poster} />
      {movie.age != null && (
        <span className={styles.ageBadge}>{movie.age}+</span>
      )}
    </div>
    <div className={styles.body}>
      <h3 className={styles.title}>{movie.title}</h3>
      <p className={styles.genre}>{movie.genre}</p>
      <Link to={`/movie/${movie.id}`} className={styles.detailBtn}>
        Подробнее
      </Link>
    </div>
  </article>
);

export default MovieCard;