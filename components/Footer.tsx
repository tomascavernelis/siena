import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Instagram, Twitter, Globe, Code, Check } from 'lucide-react';

const socialLinks = [
  { icon: Instagram, href: "#", color: "hover:text-pink-500" },
  { icon: Twitter, href: "#", color: "hover:text-blue-400" },
  { icon: Globe, href: "#", color: "hover:text-punk-cyan" },
];

const Footer: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    // Copies the entire HTML of the page, allowing for pasting into "Custom HTML" blocks in WP/Elementor
    // Note: React functionality (interactions) won't transfer perfectly without the JS bundle, 
    // but the visual design (Tailwind via CDN) will mostly persist.
    const htmlContent = document.documentElement.outerHTML;
    navigator.clipboard.writeText(htmlContent).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <footer className="py-12 border-t border-white/10 bg-black relative z-10">
      <div className="flex justify-center gap-8 mb-8">
        {socialLinks.map((social, i) => (
          <motion.a
            key={i}
            href={social.href}
            whileHover={{ y: -5 }}
            className={`text-gray-500 transition-colors ${social.color}`}
          >
            <social.icon size={24} />
          </motion.a>
        ))}
      </div>
      
      <div className="text-center flex flex-col items-center gap-4">
        <p className="text-gray-700 text-xs font-mono tracking-widest">
          © {new Date().getFullYear()} SIENA MADRELLE. ALL RIGHTS RESERVED.
        </p>
        
        {/* Developer / Copy Code Button */}
        <motion.button
            onClick={handleCopyCode}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-punk-purple/50 transition-all group"
        >
            {copied ? <Check size={12} className="text-green-500" /> : <Code size={12} className="text-gray-500 group-hover:text-punk-purple" />}
            <span className="text-[10px] font-mono text-gray-500 group-hover:text-gray-300">
                {copied ? "CODE COPIED!" : "EXPORT FOR WORDPRESS"}
            </span>
        </motion.button>
      </div>
    </footer>
  );
};

export default Footer;