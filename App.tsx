import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin, Clock, Facebook, Instagram, MessageCircle, Star } from 'lucide-react';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Reviews from './pages/Reviews';
import Contact from './pages/Contact';

// --- Shared Layout Components ---

const TopBar = () => (
  <div className="bg-secondary text-white text-sm py-2 px-4 hidden md:block">
    <div className="max-w-7xl mx-auto flex justify-between items-center">
      <div className="flex space-x-6">
        <span className="flex items-center gap-2"><Phone size={14} /> 0700 762529</span>
        <span className="flex items-center gap-2"><MapPin size={14} /> Westlands, Nairobi</span>
        <span className="flex items-center gap-2"><Clock size={14} /> Daily: 8am - 6pm</span>
      </div>
      <div className="flex space-x-4">
        <a href="#" className="hover:text-primary transition"><Facebook size={16} /></a>
        <a href="#" className="hover:text-primary transition"><Instagram size={16} /></a>
      </div>
    </div>
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <TopBar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="bg-primary text-white p-2 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 5.172C10 3.782 8.423 2.679 6.5 3c-2.823.47-4.113 6.006-4 7 .08.703 1.725 1.722 3.656 1 1.261-.472 1.963-1.454 2.344-2.5"/><path d="M14.267 5.172c0-1.39 1.577-2.493 3.5-2.172 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.963-1.454-2.344-2.5"/><path d="M8 14v.5"/><path d="M16 14v.5"/><path d="M11.25 16.25h1.5L12 17l-.75-.75Z"/><path d="M4.42 11.247A13.153 13.153 0 0 0 4 14.556C4 18.728 7.582 22.1 12 22.1c4.418 0 8-3.372 8-7.544a13.153 13.153 0 0 0-.42-3.309"/></svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 leading-tight">Westlands Paws</h1>
              <p className="text-xs text-primary font-medium tracking-wide">VETERINARY CLINIC</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors duration-200 ${
                  isActive(link.path) ? 'text-primary' : 'text-gray-600 hover:text-primary'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
          
          <div className="hidden md:block">
            <Link to="/contact" className="bg-primary hover:bg-teal-700 text-white px-5 py-2 rounded-lg text-sm font-semibold transition">
              Book Appointment
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-primary focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`block px-3 py-3 rounded-md text-base font-medium ${
                  isActive(link.path) 
                    ? 'bg-teal-50 text-primary' 
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
             <Link to="/contact" className="block w-full text-center mt-4 bg-primary text-white px-5 py-3 rounded-lg font-semibold">
              Book Appointment
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
             <div className="bg-white text-primary p-1.5 rounded-full">
               <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 5.172C10 3.782 8.423 2.679 6.5 3c-2.823.47-4.113 6.006-4 7 .08.703 1.725 1.722 3.656 1 1.261-.472 1.963-1.454 2.344-2.5"/><path d="M14.267 5.172c0-1.39 1.577-2.493 3.5-2.172 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.963-1.454-2.344-2.5"/><path d="M8 14v.5"/><path d="M16 14v.5"/><path d="M11.25 16.25h1.5L12 17l-.75-.75Z"/><path d="M4.42 11.247A13.153 13.153 0 0 0 4 14.556C4 18.728 7.582 22.1 12 22.1c4.418 0 8-3.372 8-7.544a13.153 13.153 0 0 0-.42-3.309"/></svg>
            </div>
            <h3 className="text-xl font-bold text-white">Westlands Paws</h3>
          </div>
          <p className="mb-4 text-gray-400">Compassionate veterinary care in Westlands trusted by pet owners for over 15 years.</p>
          <div className="flex items-center gap-1 text-accent">
            <Star fill="#f59e0b" size={16} />
            <Star fill="#f59e0b" size={16} />
            <Star fill="#f59e0b" size={16} />
            <Star fill="#f59e0b" size={16} />
            <Star fill="#f59e0b" size={16} className="half-star" /> {/* Logic needed for half star visual or just keep full */}
            <span className="ml-2 text-white font-semibold">4.6/5 (65 Reviews)</span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-6">Quick Links</h4>
          <ul className="space-y-3">
            <li><Link to="/" className="hover:text-primary transition">Home</Link></li>
            <li><Link to="/about" className="hover:text-primary transition">About Us</Link></li>
            <li><Link to="/services" className="hover:text-primary transition">Services</Link></li>
            <li><Link to="/contact" className="hover:text-primary transition">Contact & Booking</Link></li>
            <li><Link to="/reviews" className="hover:text-primary transition">Customer Reviews</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-6">Contact Us</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MapPin className="text-primary mt-1" size={18} />
              <span>09 Mayfair Maisonettes B2,<br/>Mpaka Rd, Westlands, Nairobi<br/>Brick Court Ltd</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="text-primary" size={18} />
              <span>0700 762529</span>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="text-primary" size={18} />
              <span>Open Daily: 8am - 6pm</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} Westlands Paws Veterinary Clinic. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

const WhatsAppButton = () => (
  <a
    href="https://wa.me/254700762529"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition z-50 animate-bounce"
    title="Chat on WhatsApp"
  >
    <MessageCircle size={28} fill="white" />
  </a>
);

export default function App() {
  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen font-sans bg-gray-50">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </HashRouter>
  );
}