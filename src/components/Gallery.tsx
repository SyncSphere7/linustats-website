import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Plus } from 'lucide-react';

const galleryImages = [
  'https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?w=600&h=600&fit=crop',
  'https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?w=600&h=600&fit=crop',
  'https://images.unsplash.com/photo-1542856391-010fb87dcfed?w=600&h=600&fit=crop',
  'https://images.unsplash.com/photo-1565058379802-bbe93b2f703a?w=600&h=600&fit=crop',
  'https://images.unsplash.com/photo-1562962230-16e4623d36e6?w=600&h=600&fit=crop',
  'https://images.unsplash.com/photo-1612459284970-e8f027596582?w=600&h=600&fit=crop',
];

const Gallery = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const
      }
    }
  };

  return (
    <section id="gallery" className="py-24 md:py-32 bg-secondary/30" ref={ref}>
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center mb-16"
        >
          <span className="section-label mb-4 block">Gallery</span>
          <h2 className="section-title">
            Explore Our<br />Tattoo Gallery
          </h2>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-3 gap-4"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              variants={imageVariants}
              className="group cursor-pointer relative overflow-hidden aspect-square"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <motion.img
                src={image}
                alt={`Gallery ${index + 1}`}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.15 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
              />
              {/* Overlay */}
              <motion.div 
                className="absolute inset-0 bg-black/70 flex items-center justify-center"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div 
                  className="w-14 h-14 rounded-full border-2 border-foreground flex items-center justify-center"
                  initial={{ scale: 0, rotate: -90 }}
                  whileHover={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.4, ease: 'backOut' }}
                >
                  <Plus className="w-6 h-6" />
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <motion.a 
            href="#" 
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-foreground group"
            whileHover={{ x: 5 }}
            transition={{ duration: 0.2 }}
          >
            View Full Gallery
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Gallery;
