import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Flame } from 'lucide-react';

const MainCTA: React.FC = () => {
  return (
    <div className="w-full px-4 max-w-md mx-auto z-20 relative">
      <motion.a
        href="https://www.fanvue.com/sienamadrelle"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.95 }}
        transition={{ delay: 1.2, duration: 0.3 }}
        className="group relative w-full block"
      >
        {/* Animated Gradient Border - Hotter Colors */}
        <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 via-rose-500 to-purple-600 rounded-xl opacity-80 group-hover:opacity-100 blur-md transition duration-200 animate-pulse" />
        
        <div className="relative flex items-center justify-between bg-black/90 rounded-xl p-4 md:p-6 border border-white/10 overflow-hidden backdrop-blur-xl">
          {/* Shine Effect */}
          <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-pink-500/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1s_infinite] pointer-events-none" />

          <div className="flex items-center gap-4 z-10">
            <div className="bg-pink-600/20 p-3 rounded-lg backdrop-blur-sm border border-pink-500/30">
                <Flame className="text-pink-500 w-6 h-6 animate-pulse" fill="currentColor" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-xl font-bold font-display tracking-wide text-white group-hover:text-pink-400 transition-colors drop-shadow-md">
                JOIN EXCLUSIVE
              </span>
              <span className="text-xs text-rose-200/80 font-mono uppercase tracking-widest flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block animate-pulse"/> Limited Spots
              </span>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-pink-600 to-purple-600 p-2 rounded-full group-hover:scale-110 transition-all duration-300 shadow-lg shadow-pink-500/30">
            <ArrowRight size={20} className="text-white" />
          </div>
        </div>
      </motion.a>
    </div>
  );
};

export default MainCTA;