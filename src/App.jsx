import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import BrowsePage from './pages/BrowsePage';
import LoginPage from './pages/LoginPage';
import TVShowsPage from './pages/TVShowsPage';
import MoviesPage from './pages/MoviesPage';
import NewPopularPage from './pages/NewPopularPage';
import MyListPage from './pages/MyListPage';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route 
          path="/login" 
          element={<LoginPage setIsAuthenticated={setIsAuthenticated} />} 
        />
        <Route 
          path="/browse" 
          element={<BrowsePage isAuthenticated={isAuthenticated} />} 
        />
        <Route 
          path="/tv-shows" 
          element={<TVShowsPage isAuthenticated={isAuthenticated} />} 
        />
        <Route 
          path="/movies" 
          element={<MoviesPage isAuthenticated={isAuthenticated} />} 
        />
        <Route 
          path="/new-popular" 
          element={<NewPopularPage isAuthenticated={isAuthenticated} />} 
        />
        <Route 
          path="/my-list" 
          element={<MyListPage isAuthenticated={isAuthenticated} />} 
        />
      </Routes>
    </Router>
  );
}

export default App;
