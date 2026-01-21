
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import {
  Menu as MenuIcon,
  X,
  Utensils,
  ShoppingBag,
  Phone,
  Instagram,
  Facebook,
  MessageCircle,
  ChevronUp,
  MapPin,
  Clock,
  ArrowRight
} from 'lucide-react';

import Home from './pages/Home';
import About from './pages/About';
import MenuPage from './pages/Menu';
import Reservations from './pages/Reservations';
import Gallery from './pages/Gallery';
import Reviews from './pages/Reviews';
import Contact from './pages/Contact';

import { RESTAURANT_NAME, WHATSAPP_NUMBER } from './constants';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },

    { name: 'Menu', path: '/menu' },
    { name: 'Reservations', path: '/reservations' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Contact Us', path: '/contact' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-stone-900/90 backdrop-blur-md text-stone-100 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-bold tracking-tighter serif text-white">
              LUMIÈRE<span className="text-gold">.</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-gold ${location.pathname === link.path ? 'text-gold' : 'text-stone-300'
                  }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/menu"
              className="bg-gold text-stone-900 px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 hover:bg-gold/90 transition-all"
            >
              <Utensils size={16} /> View Menu
            </Link>
          </div>

          <div className="lg:hidden flex items-center gap-4">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-stone-300 hover:text-white"
            >
              {isOpen ? <X size={28} /> : <MenuIcon size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-stone-900 border-t border-stone-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-4 text-base font-medium rounded-md ${location.pathname === link.path ? 'bg-stone-800 text-gold' : 'text-stone-300'
                  }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-stone-950 text-stone-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tighter serif">
              LUMIÈRE<span className="text-gold">.</span>
            </h2>
            <p className="text-stone-400 text-sm leading-relaxed">
              Experience the pinnacle of fine dining where culinary artistry meets premium ingredients. Every dish tells a story of passion and excellence.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-gold transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-gold transition-all">
                <Facebook size={18} />
              </a>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-gold transition-all">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm text-stone-400">
              <li><Link to="/menu" className="hover:text-gold transition-colors">Digital Menu</Link></li>
              <li><Link to="/reservations" className="hover:text-gold transition-colors">Table Booking</Link></li>
              <li><Link to="/gallery" className="hover:text-gold transition-colors">Gallery</Link></li>
              <li><Link to="/reviews" className="hover:text-gold transition-colors">Reviews</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm text-stone-400">
              <li className="flex gap-3">
                <MapPin size={18} className="text-gold flex-shrink-0" />
                <span>123 Culinary Ave, Gastronomy District,<br />Fine City, FC 56789</span>
              </li>
              <li className="flex gap-3">
                <Phone size={18} className="text-gold flex-shrink-0" />
                <span>+1 (234) 567-890</span>
              </li>
              <li className="flex gap-3">
                <MessageCircle size={18} className="text-gold flex-shrink-0" />
                <span>WhatsApp: +1 234 567 890</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">Opening Hours</h3>
            <ul className="space-y-4 text-sm text-stone-400">
              <li className="flex justify-between">
                <span>Mon - Thu</span>
                <span className="text-white">5:00 PM - 10:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Fri - Sat</span>
                <span className="text-white">5:00 PM - 11:30 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span className="text-white">12:00 PM - 9:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-stone-800 text-center text-stone-500 text-xs">
          <p>© {new Date().getFullYear()} {RESTAURANT_NAME}. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen relative">
        <Navbar />
        <main className="flex-grow pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/reservations" element={<Reservations />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />

        {/* Global Floating WhatsApp Button */}
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-8 right-8 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group"
          aria-label="Contact on WhatsApp"
        >
          <MessageCircle size={32} />
          <span className="absolute right-full mr-4 bg-stone-900 text-white px-3 py-1.5 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Chat with us
          </span>
        </a>

        {/* Scroll Top Button (Optional helper) */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-28 right-8 z-50 bg-stone-900/50 backdrop-blur text-white p-4 rounded-full shadow hover:bg-stone-900 transition-colors"
        >
          <ChevronUp size={24} />
        </button>
      </div>
    </Router>
  );
};

export default App;
