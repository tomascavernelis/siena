import React, { useEffect } from 'react';
import Noise from './components/Noise';
import Hero from './components/Hero';
import MainCTA from './components/MainCTA';
import BentoGallery from './components/BentoGallery';
import Pricing from './components/Pricing';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import { motion, useScroll, useTransform } from 'framer-motion';

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  
  // Parallax effects for the background video
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-pink-500 selection:text-white overflow-hidden font-sans">
      <Noise />
      
      {/* IMMERSIVE VIDEO BACKGROUND */}
      <div className="fixed inset-0 z-0 w-full h-[100dvh] overflow-hidden">
        <div className="absolute inset-0 bg-black/50 z-10" /> {/* Slightly lighter overlay to see the video better */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 z-10" />
        
        <motion.div style={{ y: videoY }} className="w-full h-full">
            <video 
                autoPlay 
                loop 
                muted 
                playsInline 
                className="w-full h-full object-cover object-center opacity-90"
            >
                {/* Lying on the beach video - Centered */}
                <source src="https://hyperlearnstudio.com/wp-content/uploads/2025/12/social_academia.ugc_httpss.mj_.run0qfguRYTBhY_-ar_73128_-bs_2_-vid_689cc61a-72f0-4e2e-a33a-4abc7d443be7_0.mp4" type="video/mp4" />
            </video>
        </motion.div>
      </div>

      {/* Main Content */}
      <main className="relative z-20">
        <div className="min-h-screen flex flex-col justify-start pt-10">
            <Hero />
            <div className="mt-6 mb-12">
                <MainCTA />
            </div>
            
            {/* Scroll Indicator */}
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8, y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 2 }}
                className="mx-auto text-pink-500 text-xs font-mono tracking-[0.3em] text-center mb-12 uppercase drop-shadow-[0_0_8px_rgba(236,72,153,0.8)]"
            >
                Scroll to Enter
            </motion.div>

            <BentoGallery />
        </div>

        <Pricing />
        <Newsletter />
        <Footer />
      </main>
      
      {/* Global CSS */}
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default App;