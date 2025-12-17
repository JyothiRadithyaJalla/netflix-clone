import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Globe } from 'lucide-react';

const Header = () => {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-netflix-black shadow-lg' : 'bg-gradient-to-b from-black/80 to-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-8 py-6">
        <motion.h1 
          whileHover={{ scale: 1.05 }}
          className="text-netflix-red text-3xl md:text-4xl font-bold cursor-pointer"
          onClick={() => navigate('/')}
        >
          STREAMFLIX
        </motion.h1>
        
        <div className="flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 border border-white/30 rounded-md hover:border-white/60 transition-colors"
          >
            <Globe className="w-4 h-4" />
            <span className="hidden sm:inline">English</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/login')}
            className="px-6 py-2 bg-netflix-red text-white font-semibold rounded-md hover:bg-red-700 transition-colors"
          >
            Sign In
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
