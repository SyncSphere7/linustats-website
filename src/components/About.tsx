import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const
      }
    }
  };

  return (
    <section id="about" className="py-24 md:py-32 bg-background" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div 
          className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Text Content */}
          <motion.div variants={itemVariants} className="order-2 md:order-1">
            <motion.span 
              className="section-label mb-4 block"
              variants={itemVariants}
            >
              About LinusTats
            </motion.span>
            <motion.h2 
              className="text-4xl md:text-5xl lg:text-6xl font-serif uppercase tracking-wider mb-8 leading-tight"
              variants={itemVariants}
            >
              The Best<br />Tattoo Studio<br />in Kampala!
            </motion.h2>
            <motion.p 
              className="text-muted-foreground leading-relaxed mb-8 text-lg"
              variants={itemVariants}
            >
              At LinusTats, our skilled and seasoned tattoo craftsmen excel in numerous styles, 
              encompassing complex black and gray patterns to dynamic, vivid artworks. Whether 
              you're in search of a petite, impactful piece or an elaborate full sleeve, we are 
              committed to accurately and imaginatively actualizing your concept. Enjoy a relaxed 
              studio atmosphere with mobile tattoo services available.
            </motion.p>
            <motion.a 
              href="#services" 
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-foreground group"
              variants={itemVariants}
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
            >
              View Our Services
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </motion.a>
          </motion.div>

          {/* Image */}
          <motion.div
            variants={itemVariants}
            className="order-1 md:order-2"
          >
            <motion.div 
              className="relative aspect-[4/5] overflow-hidden"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.5 }}
            >
              <motion.img
                src="https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?w=800&h=1000&fit=crop"
                alt="Tattoo Studio"
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent pointer-events-none" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
