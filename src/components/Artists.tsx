import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';

const artists = [
  {
    name: 'Linus',
    specialty: 'Owner & Lead Artist',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=600&fit=crop&crop=faces',
  },
];

const Artists = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 60 },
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
    <section id="artists" className="py-24 md:py-32 bg-secondary/30" ref={ref}>
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center mb-16"
        >
          <span className="section-label mb-4 block">Meet The Artist</span>
          <h2 className="section-title">
            The Creative<br />Mind
          </h2>
        </motion.div>

        {/* Artists Grid */}
        <motion.div 
          className="flex justify-center"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {artists.map((artist) => (
            <motion.div
              key={artist.name}
              variants={cardVariants}
              className="group cursor-pointer"
            >
              <motion.div 
                className="relative overflow-hidden aspect-[4/5] mb-4"
                whileHover={{ y: -10 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              >
                <motion.img
                  src={artist.image}
                  alt={artist.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                />
                {/* Hover overlay */}
                <motion.div 
                  className="absolute inset-0 bg-black/60 flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.span 
                    className="text-sm uppercase tracking-widest text-foreground border-b border-foreground pb-1"
                    initial={{ y: 20, opacity: 0 }}
                    whileHover={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    Learn more
                  </motion.span>
                </motion.div>
              </motion.div>
              <motion.h3 
                className="text-xl font-serif mb-1"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                {artist.name}
              </motion.h3>
              <p className="text-sm text-muted-foreground uppercase tracking-wider">
                {artist.specialty}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Artists;
