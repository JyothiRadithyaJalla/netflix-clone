import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import HeroBanner from '../components/HeroBanner';
import ContentRow from '../components/ContentRow';
import { getMovieData } from '../utils/mockData';

const BrowsePage = () => {
  const [movies, setMovies] = useState({});

  useEffect(() => {
    setMovies(getMovieData());
  }, []);

  return (
    <div className="min-h-screen bg-netflix-black">
      <Navbar />
      <HeroBanner movie={movies.trending?.[0]} />
      
      <div className="relative z-10 -mt-32 space-y-12 pb-20">
        {movies.trending && (
          <ContentRow title="Trending Now" movies={movies.trending} />
        )}
        {movies.popular && (
          <ContentRow title="Popular on StreamFlix" movies={movies.popular} />
        )}
        {movies.action && (
          <ContentRow title="Action & Adventure" movies={movies.action} />
        )}
        {movies.comedy && (
          <ContentRow title="Comedies" movies={movies.comedy} />
        )}
        {movies.horror && (
          <ContentRow title="Horror Movies" movies={movies.horror} />
        )}
        {movies.documentary && (
          <ContentRow title="Documentaries" movies={movies.documentary} />
        )}
      </div>
    </div>
  );
};

export default BrowsePage;
