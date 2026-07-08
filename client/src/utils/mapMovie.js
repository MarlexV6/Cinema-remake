import { getYoutubeEmbedUrl, getYoutubeWatchUrl } from './youtube';

const parseTags = (tags) => {
  if (Array.isArray(tags)) return tags.join(', ');
  if (typeof tags === 'string') return tags.split(',').map((t) => t.trim()).join(', ');
  return '';
};

const parseArray = (value) => {
  if (Array.isArray(value)) return value;
  if (typeof value === 'string' && value.length > 0) return value.split(',').map((v) => v.trim());
  return [];
};

const buildSessions = (dates, cinemas) => {
  const dateList = parseArray(dates);
  const cinemaList = parseArray(cinemas);

  if (!dateList.length) return [];

  return dateList.map((dateStr, idx) => {
    const parts = dateStr.split(' ');
    return {
      cinema: cinemaList[idx] ?? cinemaList[0] ?? 'Кинотеатр',
      date: parts[0] ?? dateStr,
      time: parts[1] ?? '18:00',
    };
  });
};

export const mapMovie = (movie) => ({
  id: movie.id,
  title: movie.name,
  poster: movie.image,
  tags: parseArray(movie.tags),
  genre: parseTags(movie.tags),
  age: movie.age,
  description: movie.description,
  duration: movie.duration,
  trailer: movie.trailer,
  trailerEmbed: getYoutubeEmbedUrl(movie.trailer),
  trailerWatch: getYoutubeWatchUrl(movie.trailer),
  sessions: buildSessions(movie.dates, movie.cinema),
});

export const mapMovies = (movies) => movies.map(mapMovie);