import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, 
  X, 
  Sparkles, 
  BookOpen, 
  Camera, 
  Phone, 
  Home, 
  ArrowRight 
} from 'lucide-react';

const links = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/courses', label: 'Courses', icon: BookOpen },
  { to: '/gallery', label: 'Gallery', icon: Camera },
  { to: '/contact', label: 'Contact', icon: Phone },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle background change on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/80 backdrop-blur-lg border-b border-white/10 py-3' : 'bg-transparent py-5'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6">
        
        {/* Logo Area */}
        <NavLink to="/" className="flex items-center gap-2 group">
          <div className="bg-gradient-to-tr from-amber-400 to-amber-600 p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
            <Sparkles className="text-black w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tighter text-white uppercase">
            AS <span className="text-amber-500">Academy</span>
          </span>
        </NavLink>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <li key={link.to} className="relative">
              <NavLink
                to={link.to}
                className={({ isActive }) => `
                  text-sm font-semibold tracking-wide transition-colors
                  ${isActive ? 'text-amber-500' : 'text-gray-300 hover:text-white'}
                `}
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <motion.div 
                        layoutId="nav-underline"
                        className="absolute -bottom-[22px] left-0 right-0 h-0.5 bg-amber-500"
                      />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Action Button */}
        <div className="hidden md:block">
          <a 
            href="https://wa.me/918527037100" 
            className="flex items-center gap-2 bg-white text-black px-5 py-2 rounded-full text-sm font-bold hover:bg-amber-500 hover:text-white transition-all"
          >
            Enroll Now <ArrowRight size={16} />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-6">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-4 text-xl font-medium text-gray-300 hover:text-amber-500 transition-colors"
                >
                  <link.icon size={20} className="text-amber-500" />
                  {link.label}
                </NavLink>
              ))}
              <hr className="border-white/10" />
              <button className="w-full bg-amber-500 text-black font-bold py-4 rounded-xl">
                Contact Academy
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}