import { motion } from "framer-motion";
import { 
  Phone, 
  MessageCircle, 
  Instagram, 
  MapPin, 
  Clock, 
  Send,
  Sparkles
} from "lucide-react";

export default function Contact() {
  const contactMethods = [
    {
      icon: <MessageCircle className="text-amber-500" />,
      title: "WhatsApp Chat",
      detail: "Instant Response",
      link: "https://wa.me/918527037100",
      color: "hover:border-green-500/50"
    },
    {
      icon: <Phone className="text-amber-500" />,
      title: "Call Us",
      detail: "+91 8527037100",
      link: "tel:+918527037100",
      color: "hover:border-blue-500/50"
    },
    {
      icon: <Instagram className="text-amber-500" />,
      title: "Direct Message",
      detail: "@asacademyofficial",
      link: "https://www.instagram.com/asacademyofficial/",
      color: "hover:border-pink-500/50"
    }
  ];

  return (
    <section className="bg-black text-white py-24 px-4 md:px-10 min-h-screen relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-2 text-amber-500 mb-4"
          >
            <Sparkles size={16} />
            <span className="text-xs font-bold tracking-[0.4em] uppercase">Get In Touch</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif font-bold"
          >
            Start Your <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">Beauty Journey</span>
          </motion.h2>
        </header>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Contact Info & Cards */}
          <div className="lg:col-span-1 space-y-4">
            {contactMethods.map((method, index) => (
              <motion.a
                key={index}
                href={method.link}
                target="_blank"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`flex items-center gap-5 bg-zinc-900/50 backdrop-blur-md p-6 rounded-2xl border border-white/5 transition-all ${method.color}`}
              >
                <div className="p-3 bg-white/5 rounded-xl group-hover:scale-110 transition-transform">
                  {method.icon}
                </div>
                <div>
                  <h3 className="font-bold text-lg leading-tight">{method.title}</h3>
                  <p className="text-sm text-gray-500">{method.detail}</p>
                </div>
              </motion.a>
            ))}

            {/* Studio Location Card */}
            <div className="bg-gradient-to-br from-zinc-900 to-black p-8 rounded-3xl border border-amber-500/20 mt-8">
              <div className="flex items-start gap-4 mb-6">
                <MapPin className="text-amber-500 mt-1" size={24} />
                <div>
                  <h4 className="font-bold text-xl mb-1">Our Studio</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Laxmi Nagar, Delhi<br />
                    Near Metro Pillar 32
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="text-amber-500 mt-1" size={24} />
                <div>
                  <h4 className="font-bold text-xl mb-1">Open Hours</h4>
                  <p className="text-gray-400 text-sm italic">Daily: 10:00 AM - 07:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Inquiry Form */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="lg:col-span-2 bg-zinc-900/30 backdrop-blur-sm border border-white/5 p-8 md:p-12 rounded-[2.5rem]"
          >
            <h3 className="text-2xl font-bold mb-8">Send an Inquiry</h3>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Full Name</label>
                  <input type="text" placeholder="Shadab Salmani" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-amber-500 outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Phone Number</label>
                  <input type="tel" placeholder="+91 00000 00000" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-amber-500 outline-none transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Select Course</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-amber-500 outline-none transition-all appearance-none text-gray-400">
                  <option>Bridal Makeup Mastery</option>
                  <option>Hair Styling Pro</option>
                  <option>Nail Artistry</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Message</label>
                <textarea rows="4" placeholder="How can we help you?" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-amber-500 outline-none transition-all"></textarea>
              </div>
              <button className="w-full bg-amber-500 text-black font-black py-5 rounded-xl flex items-center justify-center gap-3 hover:bg-amber-400 shadow-xl shadow-amber-500/10 transition-all">
                SUBMIT INQUIRY <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}