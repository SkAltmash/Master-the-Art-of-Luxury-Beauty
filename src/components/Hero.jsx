import { motion } from "framer-motion";
import { Instagram, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative h-screen pt-50 w-full flex items-center justify-center overflow-hidden bg-black">
      {/* 1. Background Visuals (Replace with a high-end bridal video or image) */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black z-10" />
        <img 
          src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80" 
          alt="Bridal Makeup Artistry" 
          className="w-full h-full object-cover opacity-60 scale-105 animate-slow-zoom"
        />
      </div>

      {/* 2. Floating Social Proof Badge */}
      <motion.a 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        href="https://www.instagram.com/asacademyofficial"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-20 left-6 z-20 hidden md:flex items-center gap-3 bg-white/10 backdrop-blur-md p-2 pr-6 rounded-full border border-white/20"
      >
        <div className="bg-gradient-to-tr from-yellow-400 to-amber-600 p-2 rounded-full">
          <Instagram className="h-5 w-5 text-white" strokeWidth={1.8} />
        </div>
        <div>
          <p className="text-xs text-gray-300 uppercase tracking-widest font-bold">Trusted By</p>
          <p className="text-white font-bold">14.7K+ Followers</p>
        </div>
      </motion.a>

      {/* 3. Main Content */}
      <div className="relative z-20 text-center px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1 px-4 mb-6 rounded-full border border-amber-500/50 bg-amber-500/10 text-amber-500 text-sm font-medium tracking-[0.2em] uppercase">
            #1 Bridal Academy in Laxmi Nagar, Delhi
          </span>

          <h1 className="text-5xl md:text-8xl font-serif font-bold text-white leading-tight mb-6">
            Master the Art of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500">
              Luxury Beauty
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-300 mb-10 leading-relaxed font-light">
            Join Shadab Salmani’s <span className="text-white font-semibold">AS Academy</span>. 
            Turn your passion into a professional career with our world-class Bridal & Hair Styling certification.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            {/* Primary CTA */}
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/918527037100"
              className="group relative flex items-center gap-3 bg-gradient-to-r from-amber-500 to-yellow-600 text-black px-10 py-5 rounded-full font-bold text-lg shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all"
            >
              <MessageCircle className="h-6 w-6" strokeWidth={2} />
              BOOK YOUR SEAT NOW
            </motion.a>

            {/* Secondary CTA */}
            <Link 
            to={"/courses"}
            className="text-white border-b-2 border-amber-500/50 pb-1 hover:text-amber-500 transition-colors tracking-widest font-semibold text-sm">
              VIEW COURSE MODULES
            </Link>
          </div>
        </motion.div>

        {/* 4. Academy Stats */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-8 border-t border-white/10 pt-10"
        >
          <div>
            <p className="text-3xl font-bold text-white">100%</p>
            <p className="text-xs text-gray-500 uppercase tracking-tighter">Practical Training</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-white">5-Star</p>
            <p className="text-xs text-gray-500 uppercase tracking-tighter">Student Feedback</p>
          </div>
          <div className="col-span-2 md:col-span-1">
            <p className="text-3xl font-bold text-white">Delhi</p>
            <p className="text-xs text-gray-500 uppercase tracking-tighter">Premium Studio Location</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
