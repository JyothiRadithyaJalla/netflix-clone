import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Tv, Download, Users, Smartphone } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const HomePage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Tv className="w-12 h-12" />,
      title: "Enjoy on your TV",
      description: "Watch on Smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.",
      image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=600&h=400&fit=crop"
    },
    {
      icon: <Download className="w-12 h-12" />,
      title: "Download your shows",
      description: "Save your favorites easily and always have something to watch.",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&h=400&fit=crop"
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Create profiles for kids",
      description: "Send kids on adventures with their favorite characters in a space made just for them.",
      image: "https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=600&h=400&fit=crop"
    },
    {
      icon: <Smartphone className="w-12 h-12" />,
      title: "Watch everywhere",
      description: "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen bg-netflix-black">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-screen">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1574267432644-f610a5b1e8f0?w=1920&h=1080&fit=crop"
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-netflix-black/60 to-netflix-black/30"></div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-shadow-lg max-w-4xl">
            Unlimited movies, TV shows, and more
          </h1>
          <p className="text-xl md:text-2xl mb-4 text-shadow">
            Watch anywhere. Cancel anytime.
          </p>
          <p className="text-lg md:text-xl mb-8 text-shadow">
            Ready to watch? Enter your email to create or restart your membership.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full max-w-2xl">
            <input 
              type="email"
              placeholder="Email address"
              className="flex-1 px-6 py-4 text-lg bg-white/10 backdrop-blur-md border border-white/30 rounded-md focus:outline-none focus:ring-2 focus:ring-netflix-red"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/login')}
              className="px-8 py-4 bg-netflix-red text-white text-xl font-semibold rounded-md flex items-center justify-center gap-2 hover:bg-red-700 transition-colors"
            >
              Get Started <ChevronRight className="w-6 h-6" />
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto space-y-32">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`grid md:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className={`space-y-6 ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                <div className="text-netflix-red">{feature.icon}</div>
                <h2 className="text-4xl md:text-5xl font-bold">{feature.title}</h2>
                <p className="text-xl text-gray-300">{feature.description}</p>
              </div>
              <div className={`relative ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  src={feature.image}
                  alt={feature.title}
                  className="rounded-lg shadow-2xl w-full"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-netflix-black">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-12"
          >
            Frequently Asked Questions
          </motion.h2>
          
          <div className="space-y-4">
            {[
              { q: "What is StreamFlix?", a: "StreamFlix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more." },
              { q: "How much does StreamFlix cost?", a: "Watch StreamFlix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee." },
              { q: "Where can I watch?", a: "Watch anywhere, anytime. Sign in with your StreamFlix account to watch instantly on the web or on any device." },
              { q: "What can I watch on StreamFlix?", a: "StreamFlix has an extensive library of feature films, documentaries, TV shows, anime, and more." }
            ].map((faq, index) => (
              <motion.details
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-netflix-dark/50 backdrop-blur-md border border-white/10 rounded-lg overflow-hidden group"
              >
                <summary className="px-6 py-5 text-xl font-semibold cursor-pointer hover:bg-white/5 transition-colors flex justify-between items-center">
                  {faq.q}
                  <ChevronRight className="w-6 h-6 transform group-open:rotate-90 transition-transform" />
                </summary>
                <div className="px-6 py-5 border-t border-white/10 text-gray-300">
                  {faq.a}
                </div>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
