import { Link } from 'react-router-dom';
import { Search, Home, Users, Sparkles, ShieldCheck, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const Landing = () => {
  return (
    <div className="min-h-[calc(100vh-72px)] flex flex-col bg-[#fafaf9] overflow-hidden">
      {/* Hero Section */}
      <section className="relative flex-1 flex flex-col justify-center items-center text-center px-4 py-24 md:py-32">
        {/* Abstract Background Meshes */}
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
        <div className="absolute top-[20%] right-[-10%] w-96 h-96 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-20%] left-[20%] w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000"></div>

        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="relative z-10 flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-md border border-gray-200 shadow-sm mb-8 text-sm font-medium text-indigo-600">
            <Sparkles className="w-4 h-4" /> The Smartest Way to Live Together
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6 tracking-tight leading-tight max-w-4xl">
            Find your perfect <br className="hidden md:block"/>
            <span className="text-gradient">Roommate</span> & <span className="text-gradient">PG</span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-12 max-w-2xl font-light">
            Discover compatible roommates based on lifestyle, budget, and habits. Or find premium, verified PG accommodations near your college instantly.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5">
            <Link to="/explore" className="bg-gradient-primary text-white font-semibold px-8 py-4 rounded-xl shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transition duration-300 hover:-translate-y-1 flex items-center justify-center gap-2">
              <Search className="w-5 h-5" /> Start Exploring
            </Link>
            <Link to="/register" className="bg-white/80 backdrop-blur-md hover:bg-white text-gray-900 font-semibold px-8 py-4 rounded-xl shadow-sm border border-gray-200 hover:border-indigo-200 transition duration-300 hover:-translate-y-1">
              Create Free Profile
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 md:px-20 bg-white relative z-10 border-t border-gray-100">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.2 } }
          }}
          className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10"
        >
          <motion.div variants={fadeIn} className="glass-card p-8 rounded-3xl hover:-translate-y-2 transition duration-500">
            <div className="bg-gradient-to-br from-indigo-100 to-purple-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
              <Users className="text-indigo-600 w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Compatibility Matching</h3>
            <p className="text-gray-600 leading-relaxed font-light">Our unique algorithm matches you with roommates based on food habits, sleep schedule, and budget constraints.</p>
          </motion.div>

          <motion.div variants={fadeIn} className="glass-card p-8 rounded-3xl hover:-translate-y-2 transition duration-500">
            <div className="bg-gradient-to-br from-indigo-100 to-purple-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
              <ShieldCheck className="text-indigo-600 w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Verified PGs</h3>
            <p className="text-gray-600 leading-relaxed font-light">Browse through a curated list of PGs and rooms with authentic details, images, and clear amenities listed.</p>
          </motion.div>

          <motion.div variants={fadeIn} className="glass-card p-8 rounded-3xl hover:-translate-y-2 transition duration-500">
            <div className="bg-gradient-to-br from-indigo-100 to-purple-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
              <MapPin className="text-indigo-600 w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Smart Search</h3>
            <p className="text-gray-600 leading-relaxed font-light">Filter accommodations effortlessly by location across major Indian cities, rent budgets, and specific gender preferences.</p>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
};

export default Landing;
