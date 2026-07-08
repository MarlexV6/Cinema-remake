import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';          // ← путь исправлен
import Footer from './components/Footer';          // ← путь исправлен
import MainPage from './pages/MainPage';           // ← если pages на одном уровне с components, то путь './pages/...'
import AllMoviesPage from './pages/AllMoviesPage';
import TagsPage from './pages/TagsPage';
import MoviePage from './pages/MoviePage';
import EntryPage from './pages/EntryPage';
import RegistrationPage from './pages/RegistrationPage';
import ErrorPage from './pages/ErrorPage';
import './styles/global.scss';   // ← название файла (у вас global.scss, не globals)

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="/movies" element={<AllMoviesPage />} />
            <Route path="/movie/:id" element={<MoviePage />} />
            <Route path="/entry" element={<EntryPage />} />
            <Route path="/registration" element={<RegistrationPage />} />
            <Route path="/tags" element={<TagsPage />} />
            <Route path="*" element={<ErrorPage />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;