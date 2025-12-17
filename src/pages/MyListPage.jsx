import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import ContentRow from '../components/ContentRow';
import { getMovieData } from '../utils/mockData';
import { Heart, Clock, Star, TrendingUp } from 'lucide-react';

const MyListPage = () => {
  const [myList, setMyList] = useState({});

  useEffect(() => {
    const data = getMovieData();
    setMyList({
      favorites: [...data.trending.slice(0, 4), ...data.popular.slice(0, 4), ...data.action.slice(0, 4)],
      watchLater: [...data.comedy.slice(0, 4), ...data.horror.slice(0, 4), ...data.documentary.slice(0, 4)],
      recentlyAdded: [...data.tvShows.slice(0, 6), ...data.action.slice(4, 10)],
      continueWatching: [...data.trending.slice(4, 8), ...data.popular.slice(4, 8)]
    });
  }, []);

  const stats = [
    { icon: Heart, label: 'Favorites', count: myList.favorites?.length || 0, color: 'text-red-500' },
    { icon: Clock, label: 'Watch Later', count: myList.watchLater?.length || 0, color: 'text-blue-500' },
    { icon: Star, label: 'Recently Added', count: myList.recentlyAdded?.length || 0, color: 'text-yellow-500' },
    { icon: TrendingUp, label: 'Continue Watching', count: myList.continueWatching?.length || 0, color: 'text-green-500' }
  ];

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
            <Heart className="w-12 h-12 text-netflix-red fill-netflix-red" />
            <h1 className="text-5xl font-bold">My List</h1>
          </div>
          <p className="text-gray-400 text-lg mb-8">
            Your personalized collection of movies and shows
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10"
              >
                <stat.icon className={`w-8 h-8 ${stat.color} mb-3`} />
                <p className="text-3xl font-bold mb-1">{stat.count}</p>
                <p className="text-gray-400 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="space-y-12 pb-20">
          <ContentRow title="Continue Watching" movies={myList.continueWatching || []} />
          <ContentRow title="Favorites" movies={myList.favorites || []} />
          <ContentRow title="Watch Later" movies={myList.watchLater || []} />
          <ContentRow title="Recently Added" movies={myList.recentlyAdded || []} />
        </div>
      </div>
    </div>
  );
};

export default MyListPage;
