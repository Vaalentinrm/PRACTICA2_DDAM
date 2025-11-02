import React, { useState, useEffect } from 'react';
import { useMovies } from '../context/MovieContext';
import MovieCard from '../components/MovieCard';

// ==============================================
// CONFIGURACIÓN DE LA API (¡¡¡IMPORTANTE!!!)
// ==============================================
const TMDB_API_KEY = '258c553af9054711a164c777f07e2365'; // <--- ¡YA ESTÁ TU API KEY!
const BASE_URL = 'https://api.themoviedb.org/3';


// (La función fetchWithRetry sigue igual, es buena práctica)
const fetchWithRetry = async (url, options, retries = 3) => {
  for (let i = 0; i < retries; i++) {
      try {
          const response = await fetch(url, options);
          if (!response.ok) {
              if (response.status !== 429 && response.status < 500) {
                  throw new Error(`HTTP Error: ${response.status}`);
              }
              throw new Error('Server limit exceeded, retrying...');
          }
          return response;
      } catch (error) {
          if (i < retries - 1) {
              const delay = Math.pow(2, i) * 1000 + Math.random() * 1000;
              await new Promise(resolve => setTimeout(resolve, delay));
          } else {
              throw error;
          }
      }
  }
};
// ==============================================


const Home = () => {
  const { setAllMoviesCache } = useMovies();
  const [movies, setMovies] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isSearching, setIsSearching] = useState(false);

  // La lógica de fetchMovies sigue siendo la misma
  const fetchMovies = async (query = '') => {
    if (TMDB_API_KEY === 'TU_API_KEY_AQUI') { // Fallback por si acaso
      setError("Error: Por favor, reemplaza 'TU_API_KEY_AQUI' con tu clave de API de TMDB.");
      return;
    }
    setLoading(true);
    setError(null);
    let endpoint = '';
    
    if (query.trim() === '') {
      endpoint = `${BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&language=es-ES&page=1`;
      setIsSearching(false);
    } else {
      endpoint = `${BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&language=es-ES&query=${encodeURIComponent(query)}&page=1`;
      setIsSearching(true);
    }

    try {
      const response = await fetchWithRetry(endpoint, {});
      const data = await response.json();
      if (data.results) {
        setMovies(data.results);
        setAllMoviesCache(prevCache => {
            const newMovies = data.results.filter(
                newMovie => !prevCache.some(cachedMovie => cachedMovie.id === newMovie.id)
            );
            return [...prevCache, ...newMovies];
        });
      } else {
        setMovies([]);
      }
    } catch (err) {
      console.error("Error al obtener datos de TMDB:", err);
      setError(`No se pudieron cargar las películas. Detalle: ${err.message}`);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchMovies(searchQuery);
  };
  
  const titleText = isSearching 
    ? `Resultados para "${searchQuery}"` 
    : 'Películas Populares';

  // Componente de Loader
  const renderLoader = () => (
    <div className="loader">
      <svg className="spinner" xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      <p>Cargando datos...</p>
    </div>
  );

  return (
    <div className="page-container">
      
      {/* Formulario de Búsqueda */}
      <form onSubmit={handleSearchSubmit} className="search-form">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Buscar títulos de películas..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-button" aria-label="Buscar">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </button>
        </div>
      </form>

      {/* Indicador de carga y Mensajes de estado */}
      {loading && renderLoader()}

      {error && (
        <div className="error-message">
          <p>¡Error de la API!</p>
          <p>{error}</p>
        </div>
      )}
      
      {!loading && !error && (
        <>
          <h2 className="page-title">{titleText}</h2>
          
          {movies.length === 0 && isSearching && (
            <div className="empty-state">
              <p className="empty-title">Sin Resultados 😔</p>
              <p className="empty-subtitle">Intenta buscar con un título más general.</p>
            </div>
          )}

          <div className="movie-grid">
            {movies.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Home;