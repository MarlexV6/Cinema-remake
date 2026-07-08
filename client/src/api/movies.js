import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

export const getAllMovies = () => api.get('/movies').then((res) => res.data);

export const getMovieById = (id) => api.get(`/movies/${id}`).then((res) => res.data);

export const createMovie = (data) => api.post('/movies', data).then((res) => res.data);

export const updateMovie = (id, data) => api.put(`/movies/${id}`, data).then((res) => res.data);

export const deleteMovie = (id) => api.delete(`/movies/${id}`);

export const findByTags = (tags = []) => {
  const params = tags.length ? { tags } : {};
  return api.get('/movies/tags', { params }).then((res) => res.data);
};