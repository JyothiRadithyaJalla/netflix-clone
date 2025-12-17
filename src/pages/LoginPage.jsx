import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';

const LoginPage = ({ setIsAuthenticated }) => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsAuthenticated(true);
    navigate('/browse');
  };

  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1574267432644-f610a5b1e8f0?w=1920&h=1080&fit=crop"
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      <div className="relative z-10">
        <div className="px-8 py-6">
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-netflix-red text-4xl font-bold cursor-pointer"
            onClick={() => navigate('/')}
          >
            STREAMFLIX
          </motion.h1>
        </div>

        <div className="flex items-center justify-center min-h-[calc(100vh-100px)] px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md bg-black/75 backdrop-blur-md rounded-lg p-8 md:p-16"
          >
            <h2 className="text-3xl font-bold mb-8">Sign In</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="email"
                  placeholder="Email or phone number"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-4 bg-netflix-dark/80 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent"
                  required
                />
              </div>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-4 bg-netflix-dark/80 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-4 bg-netflix-red text-white font-semibold rounded-md hover:bg-red-700 transition-colors"
              >
                Sign In
              </motion.button>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4" />
                  <span className="text-gray-300">Remember me</span>
                </label>
                <a href="#" className="text-gray-300 hover:underline">Need help?</a>
              </div>
            </form>

            <div className="mt-16 text-gray-400">
              <p>
                New to StreamFlix?{' '}
                <a href="#" className="text-white hover:underline">Sign up now</a>.
              </p>
              <p className="mt-4 text-xs">
                This page is protected by Google reCAPTCHA to ensure you're not a bot.{' '}
                <a href="#" className="text-blue-500 hover:underline">Learn more</a>.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
