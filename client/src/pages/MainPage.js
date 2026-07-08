import React, { useEffect, useState } from 'react';
import Carousel from '../ui/Carousel';
import MovieCard from '../ui/MovieCard';
import { getAllMovies } from '../api/movies';
import { mapMovies } from '../utils/mapMovie';
import styles from '../styles/MainPage.module.scss';

const MainPage = () => {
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
    <div className={styles.main}>
      <Carousel />
      <section className={styles.nowShowing}>
        <h2 className={styles.sectionTitle}>Сейчас в кино</h2>
        {loading && <p className={styles.status}>Загрузка...</p>}
        {error && <p className={styles.status}>{error}</p>}
        {!loading && !error && (
          <div className={styles.movieGrid}>
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </section>
      <section className={styles.about}>
        <h2>Немного о нас</h2>
        <p>
          Наш кинотеатр был основан в городе Заславле Минского района с целью развить
          местную сферу развлечений. Здесь вы встретите первоклассное обслуживание
          и самые громкие новинки кинопроката.
        </p>
        <p>
          Сайт создан для удобного выбора фильмов и быстрой покупки билетов онлайн.
        </p>
      </section>
    </div>
  );
};

export default MainPage;