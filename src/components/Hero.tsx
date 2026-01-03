import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { Clock, MapPin } from 'lucide-react';
import { useRef } from 'react';

const tattooImages = [
  '/hero-section/hero1.jpg',
  '/hero-section/hero2.jpg',
  '/hero-section/hero3.jpg',
  '/hero-section/hero4.jpg',
  '/hero-section/hero5.jpg',
  '/hero-section/hero6.jpg',
  '/hero-section/hero7.jpg',
  '/hero-section/hero8.jpg',
  '/hero-section/hero9.jpg',
  '/hero-section/hero10.jpg',
  '/hero-section/hero11.jpg',
  '/hero-section/hero12.jpg',
];

// Individual parallax speeds for each image (varies between rows)
const parallaxSpeeds = [
  -30, -20, -25, -35,  // Row 1 - moves up slower
  -15, -25, -20, -30,  // Row 2 - middle row
  -35, -15, -30, -20,  // Row 3 - moves up faster
];

interface ParallaxImageProps {
  src: string;
  index: number;
  scrollYProgress: MotionValue<number>;
  speed: number;
}

const ParallaxImage = ({ src, index, scrollYProgress, speed }: ParallaxImageProps) => {
  const y = useTransform(scrollYProgress, [0, 1], [0, speed]);
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.2 }}
      animate={{ opacity: 0.7, scale: 1 }}
      transition={{ 
        duration: 1.5, 
        delay: index * 0.08,
        ease: [0.25, 0.1, 0.25, 1]
      }}
      whileHover={{ 
        opacity: 1,
        transition: { duration: 0.4 }
      }}
      className="relative overflow-hidden cursor-pointer"
    >
      <motion.div
        style={{ y }}
        className="w-full h-full will-change-transform"
      >
        <motion.img
          src={src}
          alt=""
          className="w-full h-full object-cover scale-110"
          whileHover={{ scale: 1.15 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </motion.div>
      <div className="absolute inset-0 bg-black/30 hover:bg-black/10 transition-colors duration-500" />
    </motion.div>
  );
};

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  return (
    <section ref={containerRef} className="relative min-h-screen overflow-hidden">
      {/* Background Image Grid with Individual Parallax */}
      <div className="absolute inset-0 grid grid-cols-4 grid-rows-3 gap-0.5">
        {tattooImages.map((img, index) => (
          <ParallaxImage
            key={index}
            src={img}
            index={index}
            scrollYProgress={scrollYProgress}
            speed={parallaxSpeeds[index]}
          />
        ))}
      </div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/40 to-background/90 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 60, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif uppercase tracking-wider text-foreground mb-6"
        >
          Best Tattoo Studio in
          <br />
          <motion.span 
            className="tracking-[0.3em] inline-block"
            initial={{ opacity: 0, letterSpacing: '0.5em' }}
            animate={{ opacity: 1, letterSpacing: '0.3em' }}
            transition={{ duration: 1.5, delay: 0.6 }}
          >
            Kampala
          </motion.span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }}
          className="text-muted-foreground text-lg md:text-xl max-w-xl mb-10"
        >
          Specializing in creating unique, high-quality tattoos that tell your story
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <motion.a
            href="#book"
            whileHover={{ scale: 1.05, backgroundColor: 'hsl(var(--primary))' }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="px-8 py-4 bg-foreground text-background text-sm uppercase tracking-widest font-medium"
          >
            Book Appointment
          </motion.a>
          <motion.a
            href="#gallery"
            whileHover={{ 
              scale: 1.05, 
              backgroundColor: 'hsl(var(--foreground))',
              color: 'hsl(var(--background))'
            }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="px-8 py-4 border border-foreground/50 text-foreground text-sm uppercase tracking-widest font-medium"
          >
            View Gallery
          </motion.a>
        </motion.div>

        {/* Info Bar - Hidden on small screens, shown on md+ */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="hidden md:flex absolute bottom-8 left-6 flex-col gap-3 text-left"
        >
          <div className="flex items-center gap-3 text-muted-foreground">
            <Clock className="w-4 h-4" />
            <div>
              <p className="text-xs uppercase tracking-wider">Opens Everyday</p>
              <p className="text-sm text-foreground">8:00 AM - 10:00 PM</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <div>
              <p className="text-xs uppercase tracking-wider">Plot 1 Bukoto Street</p>
              <p className="text-sm text-foreground">Kamwokya, Kampala</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
