import React, { useState, useEffect, useContext, createContext } from 'react';

// 1.1. Creación del Contexto
const MovieContext = createContext();

// 1.2. Custom Hook para consumir el contexto
export const useMovies = () => useContext(MovieContext);

// 1.3. Componente Provider (Lógica de Persistencia y Estado Global)
export const MovieProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [allMoviesCache, setAllMoviesCache] = useState([]); 

  // Cargar favoritos desde localStorage al iniciar
  useEffect(() => {
    try {
      const storedFavorites = localStorage.getItem('tmdb-favorites');
      if (storedFavorites) {
        setFavorites(JSON.parse(storedFavorites));
      }
    } catch (e) {
      console.error("Error al cargar favoritos de localStorage:", e);
      setFavorites([]);
    } finally {
      setIsAuthReady(true);
    }
  }, []);

  // Guardar favoritos en localStorage cuando cambien
  useEffect(() => {
    if (isAuthReady) {
      try {
        localStorage.setItem('tmdb-favorites', JSON.stringify(favorites));
      } catch (e) {
        console.error("Error al guardar favoritos en localStorage:", e);
      }
    }
  }, [favorites, isAuthReady]);

  const toggleFavorite = (movieId) => {
    setFavorites(prevFavorites => {
      if (prevFavorites.includes(movieId)) {
        return prevFavorites.filter(id => id !== movieId);
      } else {
        return [...prevFavorites, movieId];
      }
    });
  };

  const isFavorite = (movieId) => favorites.includes(movieId);

  const contextValue = {
    favorites,
    toggleFavorite,
    isFavorite,
    isAuthReady,
    allMoviesCache,
    setAllMoviesCache,
  };

  return (
    <MovieContext.Provider value={contextValue}>
      {children}
    </MovieContext.Provider>
  );
};
