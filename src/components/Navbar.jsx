import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, Bell, User, ChevronDown, X } from 'lucide-react';
import { getMovieData, getNotifications, getUserProfile } from '../utils/mockData';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [userProfile, setUserProfile] = useState(null);
  
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setNotifications(getNotifications());
    setUserProfile(getUserProfile());
  }, []);

  useEffect(() => {
    if (searchQuery.trim()) {
      const allContent = getMovieData();
      const allItems = [
        ...allContent.trending,
        ...allContent.popular,
        ...allContent.action,
        ...allContent.comedy,
        ...allContent.horror,
        ...allContent.documentary,
        ...allContent.tvShows
      ];

      const results = allItems.filter(item =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.genres.some(genre => genre.toLowerCase().includes(searchQuery.toLowerCase())) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5);

      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const navItems = [
    { name: 'Home', path: '/browse' },
    { name: 'TV Shows', path: '/tv-shows' },
    { name: 'Movies', path: '/movies' },
    { name: 'New & Popular', path: '/new-popular' },
    { name: 'My List', path: '/my-list' }
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  const markNotificationAsRead = (id) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-netflix-black' : 'bg-gradient-to-b from-black/80 to-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-8 py-4">
        <div className="flex items-center gap-8">
          <motion.h1 
            whileHover={{ scale: 1.05 }}
            onClick={() => navigate('/browse')}
            className="text-netflix-red text-3xl font-bold cursor-pointer"
          >
            STREAMFLIX
          </motion.h1>
          
          <ul className="hidden md:flex items-center gap-6">
            {navItems.map((item, index) => (
              <motion.li
                key={index}
                whileHover={{ scale: 1.1 }}
                onClick={() => handleNavigation(item.path)}
                className={`cursor-pointer transition-colors ${
                  location.pathname === item.path 
                    ? 'text-white font-semibold' 
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {item.name}
              </motion.li>
            ))}
          </ul>

          <div className="md:hidden relative">
            <button className="flex items-center gap-2 text-sm">
              Browse <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-6">
          {/* Search */}
          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowSearch(!showSearch)}
            >
              <Search className="w-5 h-5" />
            </motion.button>
            
            <AnimatePresence>
              {showSearch && (
                <motion.div
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 300 }}
                  exit={{ opacity: 0, width: 0 }}
                  className="absolute right-0 top-0"
                >
                  <div className="relative">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Titles, people, genres"
                      className="w-full px-4 py-2 pr-10 bg-black/90 border border-white rounded-md focus:outline-none focus:border-netflix-red"
                      autoFocus
                    />
                    <button
                      onClick={() => {
                        setShowSearch(false);
                        setSearchQuery('');
                      }}
                      className="absolute right-2 top-1/2 -translate-y-1/2"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {searchResults.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute top-full mt-2 w-full bg-black/95 border border-white/20 rounded-md overflow-hidden"
                    >
                      {searchResults.map((result) => (
                        <motion.div
                          key={result.id}
                          whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                          onClick={() => {
                            setShowSearch(false);
                            setSearchQuery('');
                          }}
                          className="flex items-center gap-3 p-3 cursor-pointer border-b border-white/10 last:border-0"
                        >
                          <img
                            src={result.thumbnail}
                            alt={result.title}
                            className="w-16 h-9 object-cover rounded"
                          />
                          <div className="flex-1">
                            <h4 className="font-semibold text-sm">{result.title}</h4>
                            <p className="text-xs text-gray-400">
                              {result.year} • {result.type === 'tv' ? 'TV Show' : 'Movie'}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Notifications */}
          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-netflix-red rounded-full text-xs flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </motion.button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute right-0 top-full mt-2 w-80 bg-black/95 border border-white/20 rounded-md overflow-hidden"
                >
                  <div className="p-4 border-b border-white/20">
                    <h3 className="font-bold text-lg">Notifications</h3>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.map((notif) => (
                      <motion.div
                        key={notif.id}
                        whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                        onClick={() => markNotificationAsRead(notif.id)}
                        className={`flex gap-3 p-4 cursor-pointer border-b border-white/10 last:border-0 ${
                          !notif.read ? 'bg-white/5' : ''
                        }`}
                      >
                        <img
                          src={notif.thumbnail}
                          alt={notif.title}
                          className="w-16 h-9 object-cover rounded"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold text-sm">{notif.title}</h4>
                          <p className="text-xs text-gray-400 mt-1">{notif.message}</p>
                          <p className="text-xs text-gray-500 mt-1">{notif.time}</p>
                        </div>
                        {!notif.read && (
                          <div className="w-2 h-2 bg-netflix-red rounded-full mt-2"></div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Profile */}
          <div className="relative">
            <motion.div
              whileHover={{ scale: 1.1 }}
              onClick={() => setShowProfile(!showProfile)}
              className="flex items-center gap-2 cursor-pointer"
            >
              <div className="w-8 h-8 bg-netflix-red rounded flex items-center justify-center">
                <User className="w-5 h-5" />
              </div>
              <ChevronDown className="w-4 h-4" />
            </motion.div>

            <AnimatePresence>
              {showProfile && userProfile && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute right-0 top-full mt-2 w-64 bg-black/95 border border-white/20 rounded-md overflow-hidden"
                >
                  <div className="p-4 border-b border-white/20">
                    <div className="flex items-center gap-3">
                      <img
                        src={userProfile.avatar}
                        alt={userProfile.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="font-bold">{userProfile.name}</h3>
                        <p className="text-xs text-gray-400">{userProfile.plan} Plan</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 space-y-3">
                    <div className="text-sm">
                      <p className="text-gray-400">Member Since</p>
                      <p className="font-semibold">{userProfile.memberSince}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-gray-400">Watch Time</p>
                      <p className="font-semibold">{userProfile.watchTime}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-gray-400">Favorite Genres</p>
                      <div className="flex gap-2 mt-1">
                        {userProfile.favoriteGenres.map((genre, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-white/10 rounded text-xs"
                          >
                            {genre}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-white/20">
                    <motion.button
                      whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                      className="w-full p-3 text-left text-sm"
                    >
                      Account Settings
                    </motion.button>
                    <motion.button
                      whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                      className="w-full p-3 text-left text-sm"
                    >
                      Help Center
                    </motion.button>
                    <motion.button
                      whileHover={{ backgroundColor: 'rgba(229, 9, 20, 0.2)' }}
                      onClick={() => navigate('/login')}
                      className="w-full p-3 text-left text-sm text-netflix-red"
                    >
                      Sign Out
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
