import { motion } from 'framer-motion';
import { Instagram, Facebook, Twitter } from 'lucide-react';

// TikTok icon component (not in lucide-react)
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const Footer = () => {
  const linkVariants = {
    hover: { y: -2, color: 'hsl(var(--primary))' }
  };

  const socialVariants = {
    hover: { 
      scale: 1.1, 
      backgroundColor: 'hsl(var(--foreground))',
      color: 'hsl(var(--background))'
    },
    tap: { scale: 0.95 }
  };

  return (
    <footer className="py-12 bg-background border-t border-muted-foreground/10">
      <div className="container mx-auto px-6">
        <motion.div 
          className="flex flex-col md:flex-row items-center justify-between gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Logo */}
          <motion.a 
            href="#" 
            className="flex items-center"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <img 
              src="/LinusTats_logo-transparent.png" 
              alt="LinusTats Logo" 
              className="w-[70px] h-[70px] object-contain invert brightness-0 invert"
            />
          </motion.a>

          {/* Nav Links */}
          <div className="flex flex-wrap items-center justify-center gap-8">
            {['About', 'Services', 'Artists', 'Gallery', 'FAQ', 'Book'].map((link) => (
              <motion.a 
                key={link}
                href={`#${link.toLowerCase()}`} 
                className="text-sm uppercase tracking-wider text-muted-foreground relative"
                variants={linkVariants}
                whileHover="hover"
                transition={{ duration: 0.2 }}
              >
                {link}
                <motion.span 
                  className="absolute -bottom-1 left-0 w-full h-px bg-primary"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {[
              { Icon: Instagram, href: 'https://www.instagram.com/linustats_tattoo_studio/' },
              { Icon: Facebook, href: 'https://www.facebook.com/LinusTattooStudio/' },
              { Icon: Twitter, href: 'https://x.com/LinusTats' },
              { Icon: TikTokIcon, href: 'https://www.tiktok.com/@linustats' },
            ].map((social, index) => (
              <motion.a 
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-muted-foreground/30 flex items-center justify-center"
                variants={socialVariants}
                whileHover="hover"
                whileTap="tap"
                transition={{ duration: 0.2 }}
              >
                <social.Icon className="w-4 h-4" />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Copyright */}
        <motion.div 
          className="text-center mt-12 pt-8 border-t border-muted-foreground/10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="text-sm text-muted-foreground">
            © 2026 LinusTats Tattoo Studio. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
