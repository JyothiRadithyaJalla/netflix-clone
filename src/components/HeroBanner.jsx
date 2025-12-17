import React from 'react';
import { motion } from 'framer-motion';
import { Play, Info } from 'lucide-react';

const HeroBanner = ({ movie }) => {
  if (!movie) return null;

  return (
    <div className="relative h-[80vh] md:h-screen">
      <div className="absolute inset-0">
        <img 
          src={movie.backdrop}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-netflix-black via-netflix-black/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 h-full flex items-center px-8 md:px-16">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl space-y-6"
        >
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold text-shadow-lg"
          >
            {movie.title}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex items-center gap-4 text-sm md:text-base"
          >
            <span className="text-green-500 font-semibold">{movie.match}% Match</span>
            <span>{movie.year}</span>
            <span className="border border-gray-400 px-2 py-0.5">{movie.rating}</span>
            <span>{movie.duration}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-lg md:text-xl text-shadow max-w-xl"
          >
            {movie.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-8 py-3 bg-white text-black font-semibold rounded-md hover:bg-white/80 transition-colors"
            >
              <Play className="w-6 h-6 fill-current" />
              Play
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-8 py-3 bg-gray-500/70 text-white font-semibold rounded-md hover:bg-gray-500/50 transition-colors backdrop-blur-sm"
            >
              <Info className="w-6 h-6" />
              More Info
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroBanner;
