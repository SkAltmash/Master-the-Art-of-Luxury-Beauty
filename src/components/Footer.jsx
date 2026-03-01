import { NavLink } from 'react-router-dom';
import { 
  Sparkles, 
  Instagram, 
  MapPin, 
  Phone, 
  Mail, 
  ArrowUpRight,
  Heart
} from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { to: '/', label: 'Home' },
    { to: '/courses', label: 'Courses' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/contact', label: 'Contact' },
  ];

  const topCourses = [
    { to: '/courses', label: 'Bridal Mastery' },
    { to: '/courses', label: 'Hair Styling' },
    { to: '/courses', label: 'Nail Artistry' },
  ];

  return (
    <footer className="bg-[#050505] text-white pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Branding */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-tr from-amber-400 to-amber-600 p-1.5 rounded-lg">
                <Sparkles className="text-black w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tighter uppercase">
                AS <span className="text-amber-500">Academy</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Founded by Shadab Salmani, we provide world-class training in bridal makeup and professional styling in the heart of Delhi.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com/asacademyofficial" className="p-2 bg-white/5 rounded-full hover:bg-amber-500 hover:text-black transition-all">
                <Instagram size={18} />
              </a>
              <a href="https://wa.me/918527037100" className="p-2 bg-white/5 rounded-full hover:bg-amber-500 hover:text-black transition-all">
                <Phone size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h4 className="text-amber-500 font-bold uppercase tracking-widest text-xs mb-6">Navigation</h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} className="text-gray-400 hover:text-white transition-colors text-sm flex items-center group">
                    {link.label}
                    <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity ml-1" />
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Top Courses */}
          <div>
            <h4 className="text-amber-500 font-bold uppercase tracking-widest text-xs mb-6">Popular Programs</h4>
            <ul className="space-y-4">
              {topCourses.map((course, index) => (
                <li key={index}>
                  <NavLink to={course.to} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {course.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Location */}
          <div className="space-y-6">
            <h4 className="text-amber-500 font-bold uppercase tracking-widest text-xs mb-6">Visit Our Studio</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin className="text-amber-500 shrink-0" size={18} />
                <span>Laxmi Nagar, Delhi <br />Near Metro Pillar 32</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <Mail className="text-amber-500 shrink-0" size={18} />
                <span>info@asacademy.com</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            © {currentYear} AS Academy. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span>Designed with</span>
            <Heart size={12} className="text-red-500 fill-red-500" />
            <span>by <span className="text-white font-medium">Altamash</span></span>
          </div>
        </div>

      </div>
    </footer>
  );
}