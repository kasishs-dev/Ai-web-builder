import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Rocket, Zap, Globe, Sparkles } from 'lucide-react';

const Landing = () => {
  return (
    <div className="pt-24 pb-12 px-6 overflow-hidden">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto flex flex-col items-center text-center gap-8 py-20 relative">
        <div className="absolute top-0 -z-10 w-full h-[500px] bg-primary-500/10 blur-[120px] rounded-full opacity-50" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm font-medium text-primary-400 mb-4"
        >
          <Sparkles className="w-4 h-4" />
          <span>The world's fastest website builder</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold tracking-tight max-w-4xl"
        >
          Build your website with <span className="gradient-text">Pure Intelligence</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg text-dark-400 max-w-2xl"
        >
          Transform your business ideas into stunning, high-converting websites in seconds. 
          No coding, no dragging, just pure AI magic.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 mt-4"
        >
          <Link to="/register" className="px-8 py-4 rounded-full bg-primary-600 hover:bg-primary-500 text-white font-semibold text-lg transition-all shadow-lg shadow-primary-500/20">
            Create for Free
          </Link>
          <button className="px-8 py-4 rounded-full glass hover:bg-white/10 font-medium text-lg transition-all">
            See Examples
          </button>
        </motion.div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 py-20 border-t border-white/5">
        {[
          {
            icon: Zap,
            title: "Lightning Fast",
            desc: "Generate full website layouts and high-quality content in under 60 seconds."
          },
          {
            icon: Globe,
            title: "Global Ready",
            desc: "SEO optimized and responsive designs that look perfect on any device or screen."
          },
          {
            icon: Sparkles,
            title: "AI Personalization",
            desc: "Our AI understands your business and tailor-makes every word and component."
          }
        ].map((feat, i) => (
          <div key={i} className="glass p-8 rounded-3xl group hover:border-primary-500/30 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-primary-500/10 flex items-center justify-center mb-6 group-hover:bg-primary-500/20 transition-colors">
              <feat.icon className="w-6 h-6 text-primary-500" />
            </div>
            <h3 className="text-xl font-bold mb-3">{feat.title}</h3>
            <p className="text-dark-400 leading-relaxed">{feat.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Landing;
