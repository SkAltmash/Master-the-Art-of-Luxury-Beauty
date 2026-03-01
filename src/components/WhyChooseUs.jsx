import { motion } from "framer-motion";
import { 
  Users, 
  Award, 
  PlayCircle, 
  MapPin, 
  Zap, 
  Briefcase,
  Star
} from "lucide-react";

const features = [
  {
    icon: <Users className="text-amber-500" />,
    title: "14.7K+ Social Community",
    description: "Join a thriving community of artists and enthusiasts who trust our expertise.",
    delay: 0.1
  },
  {
    icon: <Award className="text-amber-500" />,
    title: "Certified Excellence",
    description: "Get ISO-certified professional certifications recognized across the industry.",
    delay: 0.2
  },
  {
    icon: <PlayCircle className="text-amber-500" />,
    title: "100% Practical Training",
    description: "No boring lectures. 100% hands-on training with real-time bridal project sessions.",
    delay: 0.3
  },
  {
    icon: <Briefcase className="text-amber-500" />,
    title: "Career Placement",
    description: "Dedicated support to help you land jobs in top salons or start your own studio.",
    delay: 0.4
  },
  {
    icon: <MapPin className="text-amber-500" />,
    title: "Prime Location",
    description: "Centrally located in Laxmi Nagar, Delhi, easily accessible via the Metro.",
    delay: 0.5
  },
  {
    icon: <Zap className="text-amber-500" />,
    title: "Expert Mentorship",
    description: "Learn directly from Shadab Salmani and industry-leading professional artists.",
    delay: 0.6
  }
];

export default function WhyChooseUs() {
  return (
    <section className="bg-black text-white py-24 px-4 md:px-10 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-600/5 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left: Text & Content */}
          <div className="lg:w-1/3 space-y-6 text-center lg:text-left">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex items-center justify-center lg:justify-start gap-2 text-amber-500"
            >
              <Star size={16} className="fill-amber-500" />
              <span className="text-xs font-bold tracking-[0.4em] uppercase">Why Choose Us</span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-serif font-bold leading-tight"
            >
              The Standard of <br />
              <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">Beauty Education</span>
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-gray-400 leading-relaxed"
            >
              At AS Academy, we don't just teach makeup; we build careers. Join the elite academy in Delhi where passion meets professional perfection.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="pt-6 hidden lg:block"
            >
              <div className="p-6 bg-zinc-900/50 rounded-3xl border border-amber-500/20 inline-block">
                <p className="text-3xl font-black text-white">5,000+</p>
                <p className="text-xs text-amber-500 uppercase font-bold tracking-widest mt-1">Students Graduated</p>
              </div>
            </motion.div>
          </div>

          {/* Right: Feature Grid */}
          <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: feature.delay }}
                whileHover={{ y: -5 }}
                className="group p-8 bg-zinc-900/30 backdrop-blur-sm border border-white/5 rounded-[2rem] hover:border-amber-500/30 transition-all"
              >
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber-500 transition-colors group-hover:text-black">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-amber-500 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}