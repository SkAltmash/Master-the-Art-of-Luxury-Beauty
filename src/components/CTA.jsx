import { motion } from "framer-motion";
import { MessageCircle, ArrowRight, Sparkles, Zap } from "lucide-react";

export default function CTABanner() {
  return (
    <section className="py-20 px-6 bg-amber-500">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-zinc-900 via-black to-zinc-900 border border-amber-500/20 p-8 md:p-20 text-center"
        >
          {/* Decorative Background Elements */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-amber-500/20 rounded-full blur-[100px]" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-amber-600/10 rounded-full blur-[100px]" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-8">
            
            {/* Animated Badge */}
            <motion.div 
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-4 py-2 rounded-full text-amber-500"
            >
              <Zap size={14} className="fill-amber-500" />
              <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em]">Next Batch Starts Soon</span>
            </motion.div>

            <h2 className="text-4xl md:text-7xl font-serif font-bold text-white leading-tight">
              Ready to Become a <br />
              <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">Professional Artist?</span>
            </h2>

            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Don't wait for the "right time." Join Shadab Salmani's AS Academy today and turn your passion into a premium career.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              {/* Primary Action */}
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://wa.me/918527037100"
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-amber-500 text-black px-10 py-5 rounded-2xl font-black text-sm tracking-widest shadow-xl shadow-amber-500/20 hover:bg-amber-400 transition-all"
              >
                BOOK FREE CONSULTATION <MessageCircle size={18} />
              </motion.a>

              {/* Secondary Action */}
              <motion.button
                whileHover={{ x: 5 }}
                className="flex items-center gap-2 text-white font-bold text-sm hover:text-amber-500 transition-colors py-4 px-6"
              >
                View Batch Schedule <ArrowRight size={18} />
              </motion.button>
            </div>

            {/* Social Trust */}
            <div className="pt-10 flex flex-col items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-black bg-zinc-800 flex items-center justify-center overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Student" />
                  </div>
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-black bg-amber-500 flex items-center justify-center text-[10px] font-bold text-black">
                  14k+
                </div>
              </div>
              <p className="text-xs text-gray-500 flex items-center gap-2 uppercase tracking-widest font-bold">
                <Sparkles size={12} className="text-amber-500" /> Join our growing community
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}