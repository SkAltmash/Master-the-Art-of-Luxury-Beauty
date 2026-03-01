import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Clock, 
  CheckCircle2, 
  Sparkles, 
  Scissors, 
  UserCheck,
  Zap,
  Award,
  ChevronRight
} from "lucide-react";

const courses = [
  {
    title: "Master Bridal Artistry",
    duration: "3 Months",
    level: "Pro Level",
    description: "The ultimate flagship course covering HD, Airbrush, and Traditional techniques.",
    highlights: ["Portfolio Shoot", "ISO Certification"],
    popular: true,
    icon: <Sparkles className="text-amber-500" />
  },
  {
    title: "Basic to Advance Makeup",
    duration: "2 Months",
    level: "Beginner",
    description: "Perfect for beginners looking to start their career in professional salon makeup.",
    highlights: ["Color Theory", "Base Perfection"],
    popular: false,
    icon: <UserCheck className="text-amber-500" />
  },
  {
    title: "Modern Hair Styling",
    duration: "1 Month",
    level: "Intermediate",
    description: "Learn 50+ trending hairstyles including Red Carpet and Bridal Buns.",
    highlights: ["Tool Mastery", "Chemical Treatments"],
    popular: false,
    icon: <Scissors className="text-amber-500" />
  },
  {
    title: "Nail Art & Extensions",
    duration: "15 Days",
    level: "Skill Booster",
    description: "Specialized training in Gel, Acrylic, and 3D Nail Artistry.",
    highlights: ["Gel Extensions", "Chrome Effects"],
    popular: false,
    icon: <Zap className="text-amber-500" />
  },
  {
    title: "Self Makeup Workshop",
    duration: "1 Week",
    level: "Personal",
    description: "Learn how to do your own makeup like a pro for parties and daily wear.",
    highlights: ["Personal Kit Guide", "Day to Night Look"],
    popular: false,
    icon: <CheckCircle2 className="text-amber-500" />
  },
  {
    title: "Saree Draping",
    duration: "3 Days",
    level: "Add-on Skill",
    description: "Master 10+ draping styles including South Indian and Modern Fusion.",
    highlights: ["Pleating Techs", "Quick Draping"],
    popular: false,
    icon: <Award className="text-amber-500" />
  },
];

export default function Courses() {
  return (
    <section className="relative overflow-hidden bg-black px-4 pb-16 pt-28 text-white md:px-6 md:pb-24 md:pt-36">
      <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-amber-400/15 blur-[120px]" />
      <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-yellow-300/10 blur-[120px]" />

      <div className="max-w-7xl mx-auto">
        <header className="mb-12 text-center md:mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-amber-500 font-bold tracking-[0.2em] uppercase text-xs md:text-sm"
          >
            Professional Training
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mt-2 text-3xl font-serif font-bold md:text-6xl"
          >
            Our <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">Courses</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-4 max-w-2xl text-sm text-zinc-300 md:text-base"
          >
            Career-focused modules with live demos, studio practice, and portfolio-ready output.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className={`relative flex flex-col rounded-3xl border p-6 backdrop-blur-md transition-colors md:p-8 ${
                course.popular
                  ? "border-amber-500/40 bg-gradient-to-b from-amber-500/10 to-zinc-900/60"
                  : "border-white/10 bg-zinc-900/55"
              }`}
            >
              {course.popular && (
                <div className="absolute -top-3 left-6 rounded-full bg-amber-500 px-3 py-1 text-[9px] font-black uppercase tracking-tighter text-black shadow-lg">
                  Most Popular
                </div>
              )}

              <div className="flex justify-between items-start mb-4">
                <div className="p-2.5 bg-amber-500/10 rounded-xl">
                  {course.icon}
                </div>
                <span className="text-[10px] text-amber-500/80 font-bold uppercase tracking-widest border border-amber-500/20 px-2 py-0.5 rounded">
                  {course.level}
                </span>
              </div>

              <h3 className="mb-2 text-xl font-bold leading-tight md:text-2xl">
                {course.title}
              </h3>
              
              <div className="mb-4 flex items-center gap-2 text-xs text-gray-400">
                <Clock size={14} className="text-amber-500" />
                <span>{course.duration}</span>
              </div>

              <p className="mb-6 flex-grow text-sm leading-relaxed text-gray-400">
                {course.description}
              </p>

              <div className="space-y-2 mb-8">
                {course.highlights.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-[11px] text-gray-300">
                    <CheckCircle2 size={12} className="text-amber-500" />
                    {item}
                  </div>
                ))}
              </div>

              <Link
                to="/contact"
                className={`flex w-full items-center justify-center gap-2 rounded-xl py-4 text-sm font-bold transition-all ${
                  course.popular 
                    ? "bg-amber-500 text-black shadow-lg shadow-amber-500/20 hover:bg-amber-400"
                    : "border border-white/10 bg-white/5 text-white hover:border-amber-500/40 hover:text-amber-200"
                }`}
              >
                Enroll Now <ChevronRight size={16} />
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mx-auto mt-12 max-w-3xl rounded-3xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 to-yellow-400/5 p-6 text-center md:mt-16 md:p-8"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-amber-400">Need Guidance?</p>
          <h3 className="mt-2 text-2xl font-bold md:text-3xl">Get Personal Course Counseling</h3>
          <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-300 md:text-base">
            Tell us your goal and timeline. We will help you choose the right track and batch.
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-black transition hover:bg-amber-500"
          >
            Talk to Counselor <ChevronRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
