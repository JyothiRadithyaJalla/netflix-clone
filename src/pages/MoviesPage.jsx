import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import HeroBanner from '../components/HeroBanner';
import ContentRow from '../components/ContentRow';
import { getMovieData } from '../utils/mockData';
import { Film } from 'lucide-react';

const MoviesPage = () => {
  const [content, setContent] = useState({});

  useEffect(() => {
    const data = getMovieData();
    setContent({
      trending: data.trending,
      action: data.action,
      comedy: data.comedy,
      horror: data.horror,
      documentary: data.documentary,
      popular: data.popular
    });
  }, []);

  return (
    <div className="min-h-screen bg-netflix-black">
      <Navbar />
      <HeroBanner movie={content.trending?.[0]} />
      
      <div className="relative z-10 -mt-32 px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 mb-8"
        >
          <Film className="w-10 h-10 text-netflix-red" />
          <h2 className="text-4xl font-bold">Movies</h2>
        </motion.div>

        <div className="space-y-12 pb-20">
          {content.trending && (
            <ContentRow title="Trending Movies" movies={content.trending} />
          )}
          {content.action && (
            <ContentRow title="Action Movies" movies={content.action} />
          )}
          {content.comedy && (
            <ContentRow title="Comedy Movies" movies={content.comedy} />
          )}
          {content.horror && (
            <ContentRow title="Horror Movies" movies={content.horror} />
          )}
          {content.popular && (
            <ContentRow title="Popular Movies" movies={content.popular} />
          )}
          {content.documentary && (
            <ContentRow title="Documentaries" movies={content.documentary} />
          )}
        </div>
      </div>
    </div>
  );
};

export default MoviesPage;
