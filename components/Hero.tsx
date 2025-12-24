import React from 'react';
import { motion } from 'framer-motion';
import { Check, Heart } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative flex flex-col items-center pt-12 pb-6 px-4 z-10">
      {/* Avatar Container */}
      <motion.div 
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }}
        className="relative mb-6"
      >
        <div className="w-32 h-32 md:w-44 md:h-44 rounded-full p-[3px] bg-gradient-to-b from-punk-purple via-pink-500 to-punk-cyan animate-spin-slow">
            {/* Inner static container to prevent image spinning */}
        </div>
        
        <div className="absolute inset-[3px] rounded-full overflow-hidden border-4 border-black bg-black">
            <img 
              src="https://hyperlearnstudio.com/wp-content/uploads/2025/12/s13n4_0009.jpg" 
              alt="Siena Madrelle" 
              className="w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-700"
            />
        </div>

        {/* Live Badge */}
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.8 }}
          className="absolute -bottom-2 -right-2 bg-black/60 backdrop-blur-md border border-red-500/50 rounded-full px-3 py-1 flex items-center gap-2 shadow-[0_0_20px_rgba(239,68,68,0.6)]"
        >
          <div className="w-2 h-2 rounded-full bg-red-600 animate-[pulse_1s_ease-in-out_infinite]" />
          <span className="text-[10px] font-bold text-red-500 tracking-wider uppercase font-display">Live Now</span>
        </motion.div>
      </motion.div>

      {/* Name & Verification */}
      <div className="flex flex-col items-center text-center gap-1">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex items-center gap-2"
        >
          <h1 className="text-4xl md:text-7xl font-display font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-pink-100 to-gray-400 drop-shadow-sm">
            SIENA MADRELLE
          </h1>
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1, type: "spring" }}
            className="bg-punk-cyan rounded-full p-1 shadow-[0_0_15px_#06b6d4]"
          >
            <Check size={14} className="text-black stroke-[4px]" />
          </motion.div>
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-punk-purple font-mono tracking-widest text-xs md:text-sm uppercase font-bold"
        >
          Your Digital Fantasy @itssienamadrelle
        </motion.p>
      </div>

      {/* Social Proof */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="mt-4 flex gap-6 text-xs text-gray-300 font-mono bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full border border-white/5"
      >
        <div className="flex items-center gap-1.5">
          <Heart size={14} className="text-pink-500 fill-pink-500 animate-pulse" />
          <span className="text-pink-100">Top 0.1% Creator</span>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;