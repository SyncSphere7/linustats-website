import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const services = [
  {
    name: 'Tattoos',
    image: 'https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?w=600&h=800&fit=crop',
    description: 'Permanent and temporary tattoos with custom designs by expert artists',
  },
  {
    name: 'Piercings',
    image: 'https://images.unsplash.com/photo-1535346511395-6d610d3e5f1c?w=600&h=800&fit=crop',
    description: 'Professional piercing services with premium, safe jewelry options',
  },
  {
    name: 'Eyebrow Tattooing',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=800&fit=crop',
    description: 'Microblading and eyebrow tattoo services for perfect brows',
  },
  {
    name: 'Tattoo Removal',
    image: 'https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?w=600&h=800&fit=crop',
    description: 'Safe and effective laser tattoo removal services',
  },
  {
    name: 'Tattoo Recovery',
    image: 'https://images.unsplash.com/photo-1590246814883-55516d8c2efd?w=600&h=800&fit=crop',
    description: 'Cover-ups and tattoo recovery to transform old ink',
  },
  {
    name: 'Body Art',
    image: 'https://images.unsplash.com/photo-1565058379802-bbe93b2f703a?w=600&h=800&fit=crop',
    description: 'Creative body art for events, parties, and special occasions',
  },
];

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 80, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const
      }
    }
  };

  return (
    <section id="services" className="py-24 md:py-32 bg-background" ref={ref}>
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center mb-16"
        >
          <span className="section-label mb-4 block">Our Services</span>
          <h2 className="section-title">
            Wide Range<br />of Offerings
          </h2>
        </motion.div>

        {/* Services Grid */}
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {services.map((service) => (
            <motion.div
              key={service.name}
              variants={cardVariants}
              className="group cursor-pointer relative overflow-hidden aspect-[3/4]"
              whileHover={{ y: -8 }}
              transition={{ duration: 0.4 }}
            >
              <motion.img
                src={service.image}
                alt={service.name}
                className="w-full h-full object-cover"
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.15 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <motion.h3 
                  className="text-2xl font-serif mb-2"
                  initial={{ y: 0 }}
                  whileHover={{ y: -5, color: 'hsl(var(--primary))' }}
                  transition={{ duration: 0.3 }}
                >
                  {service.name}
                </motion.h3>
                <motion.p 
                  className="text-sm text-muted-foreground"
                  initial={{ opacity: 0, y: 10 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  Learn more →
                </motion.p>
              </div>

              {/* Hover border effect */}
              <motion.div 
                className="absolute inset-0 border-2 border-primary pointer-events-none"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
