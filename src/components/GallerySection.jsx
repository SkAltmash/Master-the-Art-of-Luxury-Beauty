import { useEffect } from "react";
import { motion } from "framer-motion";
import {
  Instagram,
  ExternalLink,
  Sparkles,
  Play,
  ArrowRight,
  Star,
} from "lucide-react";

const reels = [
  {
    url: "https://www.instagram.com/reel/DVTcIfuEwcu/",
    title: "Bridal Glow Demo",
    tag: "HD Base",
  },
  {
    url: "https://www.instagram.com/reel/DVIyRGgDUT9/",
    title: "Reception Transformation",
    tag: "Luxury Finish",
  },
  {
    url: "https://www.instagram.com/reel/DVG_BefE0kl/",
    title: "Hair Styling Session",
    tag: "Classic Bun",
  },
  {
    url: "https://www.instagram.com/reel/DU3WIb7E8fO/",
    title: "Student Practice Reel",
    tag: "Live Class",
  },
];

export default function GallerySection({ compact = false }) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const processEmbeds = () => {
      if (window.instgrm?.Embeds) {
        window.instgrm.Embeds.process();
      }
    };

    if (!window.instgrm) {
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://www.instagram.com/embed.js";
      script.onload = processEmbeds;
      document.body.appendChild(script);
    } else {
      processEmbeds();
    }
  }, []);

  return (
    <section
      className={`relative overflow-hidden bg-black px-4 text-white md:px-6 ${
        compact ? "pb-16 pt-16 md:pb-20 md:pt-24" : "min-h-screen pb-20 pt-28 md:pb-28 md:pt-36"
      }`}
    >
      <div className="absolute -left-24 top-28 h-80 w-80 rounded-full bg-amber-400/12 blur-[120px]" />
      <div className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-yellow-300/10 blur-[120px]" />

      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col justify-between gap-8 md:mb-16 md:flex-row md:items-end">
          <div className="text-left md:max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-4 py-1.5 text-amber-400"
            >
              <Sparkles size={18} />
              <span className="text-[11px] font-bold uppercase tracking-[0.25em]">Student Spotlight</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl font-serif font-bold leading-tight md:text-6xl"
            >
              Signature Looks by Our
              <span className="block bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 bg-clip-text text-transparent italic">
                Academy Artists
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-4 max-w-2xl text-sm text-zinc-300 md:text-base"
            >
              Real student work from live sessions and final portfolio shoots. Every reel reflects practical techniques taught at AS Academy.
            </motion.p>
          </div>

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://www.instagram.com/asacademyofficial/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full border border-white/15 bg-zinc-900 px-6 py-3 transition-all hover:border-amber-500/50 hover:bg-white hover:text-black"
          >
            <Instagram size={20} className="transition-transform group-hover:rotate-12" />
            <span className="text-sm font-bold tracking-wide">Follow @asacademyofficial</span>
            <ExternalLink size={14} className="opacity-50" />
          </motion.a>
        </div>

        <div className="mb-12 grid grid-cols-2 gap-3 md:mb-12 md:max-w-lg md:gap-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <p className="text-xl font-bold text-amber-400 md:text-2xl">4+</p>
            <p className="text-xs uppercase tracking-widest text-zinc-400">Featured Reels</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <p className="text-xl font-bold text-amber-400 md:text-2xl">1,111+</p>
            <p className="text-xs uppercase tracking-widest text-zinc-400">Instagram Posts</p>
          </div>
        </div>

        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-10 md:overflow-visible md:px-0">
          {reels.map((reel, index) => (
            <motion.div
              key={reel.url}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative w-[85vw] max-w-[390px] flex-none snap-center md:w-auto md:max-w-none"
            >
              <div className="absolute -inset-0.5 rounded-[2rem] bg-gradient-to-b from-amber-500/20 to-transparent opacity-0 blur-sm transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative z-10 overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-900 shadow-2xl transition-transform duration-500 group-hover:-translate-y-2">
                <div className="pointer-events-none absolute left-0 right-0 top-0 z-20 flex h-14 items-center justify-between bg-gradient-to-b from-black/85 to-transparent px-5 md:px-6">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-300">{reel.tag}</span>
                  </div>
                  <div className="flex items-center gap-1 text-zinc-300">
                    <Star size={12} className="text-amber-400" />
                    <span className="text-[10px] font-semibold tracking-wider">Portfolio</span>
                  </div>
                </div>

                <div className="instagram-container min-h-[500px] bg-zinc-900">
                  <blockquote
                    className="instagram-media w-full"
                    data-instgrm-permalink={reel.url}
                    data-instgrm-version="14"
                    style={{ background: "#000", border: "0", margin: "0", padding: "0", width: "100%" }}
                  >
                    <div className="flex flex-col items-center justify-center p-20">
                      <Play className="mb-4 animate-ping text-amber-500/20" size={40} />
                      <p className="text-xs font-medium uppercase tracking-widest text-zinc-600">Loading Portfolio...</p>
                    </div>
                  </blockquote>
                </div>

                <div className="border-t border-white/10 bg-zinc-950/80 px-5 py-4 md:px-6">
                  <p className="text-sm font-semibold tracking-wide text-zinc-200">{reel.title}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-16 rounded-3xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 to-yellow-500/5 p-7 text-center md:mt-20 md:p-10"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-amber-300">Explore More Work</p>
          <h3 className="mt-3 text-2xl font-bold md:text-3xl">See Full Gallery on Instagram</h3>
          <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-300 md:text-base">
            Get daily updates of student transformations, bridal looks, and behind-the-scenes class moments.
          </p>
          <a
            href="https://www.instagram.com/asacademyofficial/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-black transition hover:bg-amber-500"
          >
            View All Posts <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>

      <style>{`
        .instagram-media {
          min-width: 100% !important;
          background: transparent !important;
          border-radius: 2rem !important;
        }
        .instagram-media iframe {
          border-radius: 2rem !important;
          min-height: 500px !important;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
