import React from 'react';
import { Routes, Route } from 'react-router-dom'; 
import { MovieProvider } from './context/MovieContext';
import NavBar from './components/NavBar';
import Home from './pages/Home';
import Favorites from './pages/Favorites';

const App = () => {
  return (
    <MovieProvider>
      {/* Usamos la clase del body/contenedor principal de styles.css */}
      <div className="app-container">
        
        <NavBar /> 
        
        <main>
          <Routes>
            <Route path="/" element={<Home />} /> 
            <Route path="/favorites" element={<Favorites />} />
            
            {/* Página de Error 404 */}
            <Route path="*" element={
               <div className="error-page-404">
                 <h1>404</h1>
                 <p>Página no encontrada</p>
               </div>
            } /> 
          </Routes>
        </main>
        
        {/* Footer */}
        <footer className="footer">
          <p>
            © 2024 NF-Movie Explorer | Práctica Evaluación Continua 2.
          </p>
          <p>
            Datos proporcionados por The Movie Database (TMDB).
          </p>
        </footer>
      </div>
    </MovieProvider>
  );
};

export default App;
