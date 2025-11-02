import React from 'react';
import { Link, useLocation } from 'react-router-dom'; 
import { useMovies } from '../context/MovieContext'; // Ruta al contexto

const NavBar = () => {
  const { favorites } = useMovies();
  const location = useLocation(); 
  const currentPath = location.pathname; // Ruta actual (ej: "/" o "/favorites")

  const favoriteCount = favorites.length; 

  // Función para determinar la clase activa
  const getNavLinkClass = (path) => {
    return `nav-link ${currentPath === path ? 'active' : ''}`;
  };
  
  return (
    <header className="navbar">
      <div className="container navbar-content">
        
        {/* Logo / Título */}
        <Link to="/" className="navbar-logo">
          <span className="logo-prefix">NF</span>
          <span className="logo-suffix">-Movie</span>
        </Link>
        
        {/* Enlaces de Navegación */}
        <div className="nav-links">
          <Link 
            to="/"
            className={getNavLinkClass('/')}
          >
            Inicio
          </Link>
          
          <Link 
            to="/favorites"
            className={getNavLinkClass('/favorites')}
          >
            Favoritas
            {favoriteCount > 0 && (
              <span className="favorite-count">
                {favoriteCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
};

export default NavBar;