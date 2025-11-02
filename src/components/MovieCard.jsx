import React from 'react';
import { useMovies } from '../context/MovieContext'; // Ruta al contexto

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

// Ícono del Corazón (SVG) - Ahora usa clases CSS
const HeartIcon = ({ isActive, onClick }) => (
  <svg
    onClick={onClick}
    className={isActive ? 'heart-icon active' : 'heart-icon'}
    viewBox="0 0 24 24"
    xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)"
  >
    <path
      d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
    />
  </svg>
);

const MovieCard = ({ movie }) => {
  const { toggleFavorite, isFavorite } = useMovies();
  const favoriteStatus = isFavorite(movie.id);

  const handleFavoriteClick = (e) => {
    e.stopPropagation(); 
    toggleFavorite(movie.id);
  };

  const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A';
  const posterPath = movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : '[https://placehold.co/500x750/0f172a/fff?text=No+Poster](https://placehold.co/500x750/0f172a/fff?text=No+Poster)';

  return (
    <div className="movie-card">
      
      {/* Imagen del Póster */}
      <img
        className="movie-card-poster"
        src={posterPath}
        alt={movie.title}
        onError={(e) => { e.target.onerror = null; e.target.src = '[https://placehold.co/500x750/0f172a/fff?text=No+Poster](https://placehold.co/500x750/0f172a/fff?text=No+Poster)'; }}
      />
      
      {/* Overlay con Botón de Favoritos al hacer hover */}
      <div className="movie-card-overlay">
        <HeartIcon isActive={favoriteStatus} onClick={handleFavoriteClick} />
        <p className={favoriteStatus ? 'overlay-text favorite' : 'overlay-text'}>
          {favoriteStatus ? 'FAVORITO' : 'AÑADIR'}
        </p>
        <button 
          className="button-details"
          onClick={(e) => e.stopPropagation()}
        >
          Ver Detalles
        </button>
      </div>

      {/* Indicador visual de favorito sin hover */}
      {favoriteStatus && (
        <div className="favorite-icon-badge">
          <HeartIcon isActive={true} onClick={handleFavoriteClick} />
        </div>
      )}
      
      {/* Información básica */}
      <div className="movie-card-info">
        <h3 title={movie.title}>
          {movie.title}
        </h3>
        <p>
          {releaseYear}
        </p>
      </div>
    </div>
  );
};

export default MovieCard;
