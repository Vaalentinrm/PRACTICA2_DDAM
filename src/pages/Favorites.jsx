import React from 'react';
import { useMovies } from '../context/MovieContext';
import MovieCard from '../components/MovieCard';

const Favorites = () => {
  const { favorites, isAuthReady, allMoviesCache } = useMovies();
  
  const favoriteMovies = allMoviesCache.filter(movie => favorites.includes(movie.id));

  // Componente de Loader
  const renderLoader = () => (
    <div className="loader" style={{ paddingTop: '5rem' }}>
      <svg className="spinner" xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      <p>Cargando tu lista de favoritos...</p>
    </div>
  );

  if (!isAuthReady) {
    return (
      <div className="page-container">
        {renderLoader()}
      </div>
    );
  }

  return (
    <div className="page-container">
      <h1 className="page-title">
        ❤️ Mis Películas Favoritas
      </h1>
      
      {favoriteMovies.length === 0 ? (
        <div className="empty-state">
          <p className="empty-title">
            Lista Vacía
          </p>
          <p className="empty-subtitle">
            Añade películas desde la página de Inicio para verlas aquí.
          </p>
        </div>
      ) : (
        <div className="movie-grid">
          {favoriteMovies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;