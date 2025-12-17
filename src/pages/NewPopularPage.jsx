import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import ContentRow from '../components/ContentRow';
import { getMovieData } from '../utils/mockData';
import { TrendingUp, Star, Calendar } from 'lucide-react';

const NewPopularPage = () => {
  const [content, setContent] = useState({});

  useEffect(() => {
    const data = getMovieData();
    const allContent = [
      ...data.trending,
      ...data.popular,
      ...data.action,
      ...data.tvShows
    ];

    const newReleases = allContent.filter(item => item.year === 2024);
    const topRated = allContent.filter(item => item.match >= 90).sort((a, b) => b.match - a.match);
    const comingSoon = [...data.action.slice(0, 8), ...data.comedy.slice(0, 4)];

    setContent({
      trending: data.trending,
      newReleases: newReleases.slice(0, 12),
      topRated: topRated.slice(0, 12),
      comingSoon: comingSoon
    });
  }, []);

  return (
    <div className="min-h-screen bg-netflix-black">
      <Navbar />
      
      <div className="pt-32 px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center gap-4 mb-4">
            <TrendingUp className="w-12 h-12 text-netflix-red" />
            <h1 className="text-5xl font-bold">New & Popular</h1>
          </div>
          <p className="text-gray-400 text-lg">
            Discover the latest releases and trending content
          </p>
        </motion.div>

        <div className="space-y-12 pb-20">
          {content.trending && (
            <ContentRow 
              title="Trending Now" 
              movies={content.trending}
              icon={<TrendingUp className="w-6 h-6" />}
            />
          )}
          {content.newReleases && (
            <ContentRow 
              title="New Releases" 
              movies={content.newReleases}
              icon={<Calendar className="w-6 h-6" />}
            />
          )}
          {content.topRated && (
            <ContentRow 
              title="Top Rated" 
              movies={content.topRated}
              icon={<Star className="w-6 h-6" />}
            />
          )}
          {content.comingSoon && (
            <ContentRow 
              title="Coming Soon" 
              movies={content.comingSoon}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default NewPopularPage;
