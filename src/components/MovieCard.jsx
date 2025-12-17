import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Plus, ThumbsUp, ChevronDown } from 'lucide-react';

const MovieCard = ({ movie, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative min-w-[200px] md:min-w-[280px] cursor-pointer group"
    >
      <motion.div
        whileHover={{ scale: 1.05, zIndex: 10 }}
        transition={{ duration: 0.3 }}
        className="relative rounded-md overflow-hidden"
      >
        <img 
          src={movie.thumbnail}
          alt={movie.title}
          className="w-full h-[120px] md:h-[160px] object-cover"
        />
        
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"
            >
              <div className="absolute bottom-0 left-0 right-0 p-4 space-y-2">
                <h3 className="font-semibold text-sm md:text-base">{movie.title}</h3>
                
                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black hover:bg-white/80"
                  >
                    <Play className="w-4 h-4 fill-current" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-8 h-8 border-2 border-gray-400 rounded-full flex items-center justify-center hover:border-white"
                  >
                    <Plus className="w-4 h-4" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-8 h-8 border-2 border-gray-400 rounded-full flex items-center justify-center hover:border-white"
                  >
                    <ThumbsUp className="w-4 h-4" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-8 h-8 border-2 border-gray-400 rounded-full flex items-center justify-center hover:border-white ml-auto"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.button>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <span className="text-green-500 font-semibold">{movie.match}% Match</span>
                  <span className="border border-gray-400 px-1">{movie.rating}</span>
                  <span>{movie.duration}</span>
                </div>

                <div className="flex flex-wrap gap-1 text-xs text-gray-400">
                  {movie.genres.map((genre, i) => (
                    <span key={i}>
                      {genre}{i < movie.genres.length - 1 ? ' •' : ''}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

export default MovieCard;
