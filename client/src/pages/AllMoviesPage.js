import React, { useEffect, useState } from 'react';
import MovieCard from '../ui/MovieCard';
import { getAllMovies } from '../api/movies';
import { mapMovies } from '../utils/mapMovie';
import styles from '../styles/AllMoviesPage.module.scss';

const AllMoviesPage = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getAllMovies()
      .then((data) => setMovies(mapMovies(data)))
      .catch(() => setError('Не удалось загрузить фильмы'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Сейчас в прокате</h1>
        {!loading && !error && (
          <p className={styles.subtitle}>
            {movies.length} {movies.length === 1 ? 'фильм' : movies.length < 5 ? 'фильма' : 'фильмов'} в афише
          </p>
        )}
      </div>

      {loading && <p className={styles.status}>Загрузка...</p>}
      {error && <p className={styles.status}>{error}</p>}

      {!loading && !error && (
        <div className={styles.grid}>
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default AllMoviesPage;