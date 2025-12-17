import React from 'react';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
  const footerLinks = [
    ['FAQ', 'Investor Relations', 'Privacy', 'Speed Test'],
    ['Help Center', 'Jobs', 'Cookie Preferences', 'Legal Notices'],
    ['Account', 'Ways to Watch', 'Corporate Information', 'Only on StreamFlix'],
    ['Media Center', 'Terms of Use', 'Contact Us']
  ];

  return (
    <footer className="bg-netflix-black border-t border-gray-800 px-8 md:px-16 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex gap-6 mb-8">
          <a href="#" className="hover:text-gray-400 transition-colors">
            <Facebook className="w-6 h-6" />
          </a>
          <a href="#" className="hover:text-gray-400 transition-colors">
            <Instagram className="w-6 h-6" />
          </a>
          <a href="#" className="hover:text-gray-400 transition-colors">
            <Twitter className="w-6 h-6" />
          </a>
          <a href="#" className="hover:text-gray-400 transition-colors">
            <Youtube className="w-6 h-6" />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {footerLinks.map((column, colIndex) => (
            <div key={colIndex} className="space-y-3">
              {column.map((link, linkIndex) => (
                <a
                  key={linkIndex}
                  href="#"
                  className="block text-sm text-gray-400 hover:underline"
                >
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>

        <button className="px-4 py-2 border border-gray-600 text-gray-400 text-sm rounded hover:border-white hover:text-white transition-colors mb-8">
          Service Code
        </button>

        <p className="text-xs text-gray-400">
          © 2024 StreamFlix, Inc. This is a demo website.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
