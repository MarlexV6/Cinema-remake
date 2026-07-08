import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import SessionCard from '../ui/SessionCard';
import MovieCard from '../ui/MovieCard';
import { getAllMovies, getMovieById } from '../api/movies';
import { mapMovie, mapMovies } from '../utils/mapMovie';
import { buildYoutubeEmbedSrc } from '../utils/youtube';
import styles from '../styles/MoviePage.module.scss';

const MoviePage = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [recommended, setRecommended] = useState([]);
  const [selectedSession, setSelectedSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    setSelectedSession(null);

    Promise.all([getMovieById(id), getAllMovies()])
      .then(([movieData, allMovies]) => {
        setMovie(mapMovie(movieData));
        setRecommended(
          mapMovies(allMovies).filter((m) => String(m.id) !== String(id)).slice(0, 4)
        );
      })
      .catch(() => setError('Не удалось загрузить фильм'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className={styles.page}>
        <div className={styles.status}>Загрузка...</div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className={styles.page}>
        <div className={styles.status}>{error || 'Фильм не найден'}</div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div
          className={styles.heroBackdrop}
          style={{ backgroundImage: `url(${movie.poster})` }}
          aria-hidden="true"
        />
        <div className={styles.heroOverlay} aria-hidden="true" />

        <div className={styles.heroContent}>
          <div className={styles.posterWrap}>
            <img src={movie.poster} alt={movie.title} className={styles.poster} />
            <span className={styles.ageBadge}>{movie.age}+</span>
          </div>

          <div className={styles.info}>
            <h1 className={styles.title}>{movie.title}</h1>

            <div className={styles.meta}>
              {movie.duration && (
                <span className={styles.metaItem}>
                  <span className={styles.metaLabel}>Длительность</span>
                  {movie.duration}
                </span>
              )}
              <span className={styles.metaItem}>
                <span className={styles.metaLabel}>Возраст</span>
                {movie.age}+
              </span>
              {movie.sessions.length > 0 && (
                <span className={styles.metaItem}>
                  <span className={styles.metaLabel}>Сеансов</span>
                  {movie.sessions.length}
                </span>
              )}
            </div>

            {movie.tags.length > 0 && (
              <div className={styles.tags}>
                {movie.tags.map((tag) => (
                  <Link
                    key={tag}
                    to={`/tags?tag=${encodeURIComponent(tag)}`}
                    className={styles.tag}
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            )}

            {movie.description && (
              <p className={styles.description}>{movie.description}</p>
            )}
          </div>
        </div>
      </section>

      {movie.trailerEmbed && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Трейлер</h2>
          <div className={styles.trailer}>
            <iframe
              src={buildYoutubeEmbedSrc(movie.trailerEmbed)}
              title={`Трейлер — ${movie.title}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          {movie.trailerWatch && (
            <a
              href={movie.trailerWatch}
              className={styles.trailerLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              Открыть на YouTube
            </a>
          )}
        </section>
      )}

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Расписание сеансов</h2>
        <div className={styles.sessions}>
          {movie.sessions.length > 0 ? (
            movie.sessions.map((session, idx) => (
              <button
                key={idx}
                type="button"
                className={`${styles.sessionBtn} ${selectedSession === idx ? styles.sessionBtnActive : ''}`}
                onClick={() => setSelectedSession(idx)}
              >
                <SessionCard session={session} />
              </button>
            ))
          ) : (
            <p className={styles.empty}>Нет доступных сеансов</p>
          )}
        </div>

        <div className={styles.tickets}>
          {selectedSession !== null ? (
            <p>
              Выбран сеанс: <strong>{movie.sessions[selectedSession].cinema}</strong>,{' '}
              {movie.sessions[selectedSession].date} в {movie.sessions[selectedSession].time}
            </p>
          ) : (
            <p>Выберите сеанс, чтобы перейти к покупке билета</p>
          )}
        </div>
      </section>

      {recommended.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Также рекомендуем</h2>
          <div className={styles.recommendations}>
            {recommended.map((m) => (
              <MovieCard key={m.id} movie={m} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default MoviePage;