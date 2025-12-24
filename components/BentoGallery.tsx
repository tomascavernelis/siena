import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Play, Image as ImageIcon, Clock, MapPin } from 'lucide-react';

const mediaItems = [
  // Large Hero Item (Video)
  {
    type: 'video',
    src: 'https://hyperlearnstudio.com/wp-content/uploads/2025/12/social_academia.ugc_httpss.mj_.runqZ6BQNkGhI0_-ar_73128_-bs_2_-vid_6b6f93fe-f4d2-4a03-baad-ee2c31027444_0.mp4',
    span: 'col-span-2 row-span-2',
    isLocked: false,
    label: "Sent just now",
    icon: Clock
  },
  // Beach Photo
  {
    type: 'image',
    src: 'https://hyperlearnstudio.com/wp-content/uploads/2025/12/Z-Image_00137_.png',
    span: 'col-span-1 row-span-1',
    isLocked: false,
    label: "My View 🌊",
    icon: MapPin
  },
  // Seductive Close up
  {
    type: 'image',
    src: 'https://hyperlearnstudio.com/wp-content/uploads/2025/12/s13n4_0015.jpg',
    span: 'col-span-1 row-span-2',
    isLocked: true, 
    label: "Check DMs",
    icon: null
  },
  // AI Abstract Video
  {
    type: 'video',
    src: 'https://hyperlearnstudio.com/wp-content/uploads/2025/12/AnimateDiff_00102-audio.mp4',
    span: 'col-span-1 row-span-1',
    isLocked: false,
    label: "Mood",
    icon: null
  },
  // Bikini Shot
  {
    type: 'image',
    src: 'https://hyperlearnstudio.com/wp-content/uploads/2025/12/Z-Image_00135_.png',
    span: 'col-span-2 row-span-1',
    isLocked: false,
    label: "Today's Outfit",
    icon: null
  },
  // Darker Vibe
  {
    type: 'image',
    src: 'https://hyperlearnstudio.com/wp-content/uploads/2025/12/ComfyUI-355472643852722_00000.png',
    span: 'col-span-1 row-span-1',
    isLocked: true,
    label: "Archive (2024)",
    icon: Lock
  }
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  }
};

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 }
};

const BentoGallery: React.FC = () => {
  return (
    <section className="px-4 py-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6 px-2 border-l-4 border-pink-500 pl-4">
         <div>
            <h3 className="text-white font-display font-bold text-lg tracking-wider">RECENT ACTIVITY</h3>
            <p className="text-xs text-gray-400 font-mono">Online 4 minutes ago</p>
         </div>
         <div className="flex items-center gap-2 bg-pink-500/10 px-3 py-1 rounded-full border border-pink-500/20">
             <span className="w-1.5 h-1.5 rounded-full bg-pink-500 animate-pulse"></span>
             <span className="text-[10px] text-pink-400 font-mono uppercase tracking-widest">Posting Now</span>
         </div>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-3 gap-2 md:gap-4 auto-rows-[120px] md:auto-rows-[200px]"
      >
        {mediaItems.map((media, i) => (
          <motion.div
            key={i}
            variants={item}
            className={`relative group rounded-xl overflow-hidden border border-white/10 bg-black/40 backdrop-blur-sm ${media.span} cursor-pointer`}
          >
            {media.type === 'video' ? (
                <video 
                    autoPlay 
                    loop 
                    muted 
                    playsInline
                    className={`w-full h-full object-cover object-center transition-all duration-700 ${media.isLocked ? 'blur-xl brightness-50' : 'brightness-90 group-hover:scale-105 group-hover:brightness-110'}`}
                >
                    <source src={media.src} type="video/mp4" />
                </video>
            ) : (
                <img 
                    src={media.src} 
                    alt="Siena Exclusive" 
                    className={`w-full h-full object-cover object-center transition-all duration-700 ${media.isLocked ? 'blur-xl scale-110 brightness-50' : 'group-hover:scale-110 group-hover:brightness-110'}`}
                />
            )}

            {/* Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />

            {/* Locked State Overlay */}
            {media.isLocked && (
                <div className="absolute inset-0 flex flex-col items-center justify-center z-10 p-4 text-center">
                    <div className="bg-white/10 p-3 rounded-full backdrop-blur-md border border-white/20 mb-2 shadow-[0_0_15px_rgba(236,72,153,0.3)]">
                        <Lock size={18} className="text-pink-400" />
                    </div>
                    <span className="text-[10px] font-mono text-white/90 uppercase tracking-widest font-bold">See full post</span>
                </div>
            )}

            {/* Humanized Labels */}
            {!media.isLocked && (
                <>
                    <div className="absolute top-2 right-2 z-10 bg-black/40 p-1.5 rounded-full backdrop-blur-md border border-white/5">
                        {media.type === 'video' ? <Play size={10} className="fill-white text-white" /> : <ImageIcon size={10} className="text-white" />}
                    </div>
                    
                    <div className="absolute bottom-3 left-3 z-10 flex items-center gap-1.5">
                        {media.icon && <media.icon size={10} className="text-pink-400" />}
                        <span className="text-[10px] font-medium text-white tracking-wide bg-black/30 px-2 py-0.5 rounded-full backdrop-blur-sm border border-white/5 shadow-sm">
                            {media.label}
                        </span>
                    </div>
                </>
            )}
          </motion.div>
        ))}
        
        {/* 'See More' Tile */}
        <motion.a 
            href="https://www.fanvue.com/sienamadrelle"
            target="_blank"
            variants={item} 
            className="col-span-3 md:col-span-1 rounded-xl bg-gradient-to-br from-pink-900/40 to-black border border-pink-500/30 flex flex-col items-center justify-center p-4 text-center cursor-pointer group hover:from-pink-800/60 transition-all relative overflow-hidden"
        >
             <div className="absolute inset-0 bg-pink-500/10 blur-xl group-hover:bg-pink-500/20 transition-all" />
             <span className="text-3xl font-black font-display text-white mb-1 relative z-10">+142</span>
             <span className="text-xs text-pink-200 font-mono uppercase tracking-wider group-hover:text-white relative z-10">
                Show all posts
             </span>
        </motion.a>
      </motion.div>
    </section>
  );
};

export default BentoGallery;