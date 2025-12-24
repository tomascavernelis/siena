import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [focused, setFocused] = useState(false);

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-black to-punk-purple/10">
      <div className="max-w-xl mx-auto text-center">
        <h3 className="text-2xl font-display font-bold mb-8 text-white">
          JOIN THE <span className="text-punk-purple">INNER CIRCLE</span>
        </h3>
        
        <form className="relative" onSubmit={(e) => e.preventDefault()}>
          <div className="relative flex items-center">
            <input 
              type="email" 
              placeholder="ENTER YOUR SOUL ADDRESS"
              className="w-full bg-transparent border-b-2 border-white/20 py-4 px-2 text-white placeholder-gray-600 outline-none font-mono tracking-widest transition-colors focus:border-punk-cyan"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
            />
            <motion.button
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.9 }}
              className={`absolute right-0 p-2 ${focused || email ? 'text-punk-cyan' : 'text-gray-600'}`}
            >
              <Send size={20} />
            </motion.button>
          </div>
          
          {/* Animated bottom line */}
          <motion.div 
            className="absolute bottom-0 left-0 h-[2px] bg-punk-cyan shadow-[0_0_10px_#06b6d4]"
            initial={{ width: "0%" }}
            animate={{ width: focused ? "100%" : "0%" }}
            transition={{ duration: 0.3 }}
          />
        </form>
        <p className="mt-4 text-xs text-gray-500 font-mono">NO SPAM. ONLY DOPAMINE.</p>
      </div>
    </section>
  );
};

export default Newsletter;