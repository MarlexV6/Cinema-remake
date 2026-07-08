import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import MovieCard from '../ui/MovieCard';
import { getAllMovies } from '../api/movies';
import { mapMovies } from '../utils/mapMovie';
import styles from '../styles/TagsPage.module.scss';

const getUniqueTags = (movies) => {
  const tagSet = new Set();
  movies.forEach((movie) => {
    movie.tags.forEach((tag) => tagSet.add(tag));
  });
  return [...tagSet].sort((a, b) => a.localeCompare(b, 'ru'));
};

const pluralizeMovies = (count) => {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return 'фильм';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return 'фильма';
  return 'фильмов';
};

const TagsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedTag = searchParams.get('tag');

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    getAllMovies()
      .then((data) => setMovies(mapMovies(data)))
      .catch(() => setError('Не удалось загрузить фильмы'))
      .finally(() => setLoading(false));
  }, []);

  const allTags = useMemo(() => getUniqueTags(movies), [movies]);

  const filteredMovies = useMemo(() => {
    if (!selectedTag) return movies;
    return movies.filter((movie) => movie.tags.includes(selectedTag));
  }, [movies, selectedTag]);

  const handleTagClick = (tag) => {
    if (selectedTag === tag) {
      setSearchParams({});
      return;
    }
    setSearchParams({ tag });
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Жанры и теги</h1>
        <p className={styles.subtitle}>
          {selectedTag
            ? `Фильмы с тегом «${selectedTag}»`
            : 'Выберите тег, чтобы отфильтровать афишу'}
        </p>
      </div>

      {!loading && !error && allTags.length > 0 && (
        <div className={styles.tags}>
          {allTags.map((tag) => (
            <button
              key={tag}
              type="button"
              className={`${styles.tag} ${selectedTag === tag ? styles.tagActive : ''}`}
              onClick={() => handleTagClick(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      {loading && <p className={styles.status}>Загрузка...</p>}
      {error && <p className={styles.status}>{error}</p>}

      {!loading && !error && (
        <>
          {selectedTag && (
            <p className={styles.resultCount}>
              {filteredMovies.length} {pluralizeMovies(filteredMovies.length)}
            </p>
          )}
          {filteredMovies.length > 0 ? (
            <div className={styles.grid}>
              {filteredMovies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          ) : (
            <p className={styles.status}>По выбранному тегу фильмов не найдено</p>
          )}
        </>
      )}
    </div>
  );
};

export default TagsPage;