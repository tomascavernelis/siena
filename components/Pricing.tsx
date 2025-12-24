import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Check, Heart, Crown, Sparkles } from 'lucide-react';

interface PricingCardProps {
  title: string;
  price: string;
  features: string[];
  recommended?: boolean;
  premium?: boolean;
  icon: React.ElementType;
  link: string;
}

const TiltCard: React.FC<PricingCardProps> = ({ title, price, features, recommended, premium, icon: Icon, link }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`relative w-full max-w-sm mx-auto mb-8 rounded-2xl p-px ${
        recommended 
          ? "bg-gradient-to-b from-pink-500 via-punk-purple to-purple-900 shadow-[0_0_30px_rgba(236,72,153,0.4)]" 
          : premium
          ? "bg-gradient-to-b from-amber-200 via-yellow-500 to-amber-700"
          : "bg-white/20"
      }`}
    >
        {recommended && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-30 w-max">
                <span className="bg-gradient-to-r from-pink-500 to-punk-purple text-white text-[10px] font-bold px-4 py-1.5 rounded-full border border-white/20 shadow-xl tracking-[0.2em] uppercase flex items-center gap-2">
                   <Heart size={10} className="fill-white" /> Most Desired
                </span>
            </div>
        )}

      {/* High Glassmorphism for Background Video Visibility */}
      <div className="relative h-full bg-black/60 backdrop-blur-xl rounded-2xl p-6 md:p-8 flex flex-col items-center border border-white/5 overflow-hidden">
        
        <div style={{ transform: "translateZ(20px)" }} className="z-10 flex flex-col items-center w-full">
            <div className={`p-3 rounded-full mb-4 ${recommended ? 'bg-pink-500/20 text-pink-500' : premium ? 'bg-amber-500/20 text-amber-500' : 'bg-white/10 text-white'}`}>
                <Icon size={24} />
            </div>
            
            <h3 className="text-2xl font-display font-black uppercase tracking-widest text-white mb-1">{title}</h3>
            
            <div className="flex items-baseline gap-1 mb-6">
                <span className={`text-3xl font-bold font-mono ${recommended ? 'text-pink-400' : premium ? 'text-amber-400' : 'text-gray-300'}`}>{price}</span>
                <span className="text-gray-500 text-xs">/mo</span>
            </div>

            <ul className="space-y-3 w-full mb-8 text-sm">
                {features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-200">
                        <Check size={14} className={`mt-1 shrink-0 ${recommended ? 'text-pink-500' : premium ? 'text-amber-500' : 'text-gray-500'}`} />
                        <span className="font-light">{feat}</span>
                    </li>
                ))}
            </ul>

            <motion.a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full py-3.5 rounded-xl font-bold uppercase tracking-widest text-xs transition-all text-center block ${
                    recommended 
                    ? "bg-gradient-to-r from-pink-600 to-punk-purple text-white shadow-lg shadow-pink-500/30 hover:brightness-110" 
                    : premium
                    ? "bg-gradient-to-r from-amber-300 via-amber-500 to-amber-600 text-black hover:brightness-110 shadow-lg shadow-amber-500/20"
                    : "bg-white/10 hover:bg-white/20 text-white border border-white/10"
                }`}
            >
                Start Now
            </motion.a>
        </div>
      </div>
    </motion.div>
  );
};

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-16 px-4 relative z-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-display font-black text-white mb-2 neon-text-glow italic">
          CHOOSE YOUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-punk-purple">FANTASY</span>
        </h2>
        <p className="text-pink-200/60 font-mono text-xs uppercase tracking-widest">How deep do you want to go?</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 justify-center items-center md:items-stretch max-w-6xl mx-auto perspective-1000">
        <TiltCard 
          title="The Tease" 
          price="$14.99"
          icon={Sparkles}
          link="https://buy.stripe.com/7sYbIU3tu4mCgxTeWTa7C03"
          features={["Access to public beach feed", "Weekly uncensored photos", "Member-only polls", "Direct DMs"]}
        />
        <TiltCard 
          title="Girlfriend Exp." 
          price="$39.99"
          icon={Heart}
          link="https://buy.stripe.com/28E9AM3tu9GW95r8yva7C04"
          recommended={true}
          features={["Everything in Tease", "Full Uncensored Archive", "Priority Sexy Chat", "Exclusive Bathroom Selfies", "Morning Voice Notes"]}
        />
        <TiltCard 
          title="Goddess Worship" 
          price="$89.00"
          icon={Crown}
          link="https://buy.stripe.com/5kQeV6fcc9GWgxT9Cza7C05"
          premium={true}
          features={["Ultimate Access", "24/7 Personal Chat Access", "Custom Fetish Requests", "Personalized Videos", "Digital Ownership"]}
        />
      </div>
    </section>
  );
};

export default Pricing;