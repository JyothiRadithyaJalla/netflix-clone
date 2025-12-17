import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import HeroBanner from '../components/HeroBanner';
import ContentRow from '../components/ContentRow';
import { getMovieData } from '../utils/mockData';
import { Tv } from 'lucide-react';

const TVShowsPage = () => {
  const [content, setContent] = useState({});

  useEffect(() => {
    const data = getMovieData();
    setContent({
      tvShows: data.tvShows,
      drama: data.tvShows.filter(show => show.genres.includes('Drama')),
      action: data.tvShows.filter(show => show.genres.includes('Action') || show.genres.includes('Thriller')),
      comedy: data.tvShows.filter(show => show.genres.includes('Comedy')),
      scifi: data.tvShows.filter(show => show.genres.includes('Sci-Fi'))
    });
  }, []);

  return (
    <div className="min-h-screen bg-netflix-black">
      <Navbar />
      <HeroBanner movie={content.tvShows?.[0]} />
      
      <div className="relative z-10 -mt-32 px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 mb-8"
        >
          <Tv className="w-10 h-10 text-netflix-red" />
          <h2 className="text-4xl font-bold">TV Shows</h2>
        </motion.div>

        <div className="space-y-12 pb-20">
          {content.tvShows && (
            <ContentRow title="Popular TV Shows" movies={content.tvShows} />
          )}
          {content.drama && content.drama.length > 0 && (
            <ContentRow title="Drama Series" movies={content.drama} />
          )}
          {content.action && content.action.length > 0 && (
            <ContentRow title="Action & Thriller" movies={content.action} />
          )}
          {content.scifi && content.scifi.length > 0 && (
            <ContentRow title="Sci-Fi & Fantasy" movies={content.scifi} />
          )}
          {content.comedy && content.comedy.length > 0 && (
            <ContentRow title="Comedy Shows" movies={content.comedy} />
          )}
        </div>
      </div>
    </div>
  );
};

export default TVShowsPage;
