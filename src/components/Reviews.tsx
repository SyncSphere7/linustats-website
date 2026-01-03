import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const reviews = [
  {
    text: "Linus is a superb artist, very professional and his shop is as modern and clean as any I have ever been to in the USA. His staff is great too. It's a comfortable and stylish shop with a mellow and friendly vibe.",
    name: 'Clay Fife',
    date: 'Dec 2025',
    rating: 5,
    image: '/CF profile pic.png',
    service: 'Tattoos',
    style: 'Black & gray',
  },
  {
    text: "This is where I got my first tattoo and it was a great experience! Despite the tattoo artist being late and online communication being slow, they have clean professional facilities and they did an amazing job executing my tattoo idea!! Their prices are very fair and the studio in itself is also well located. Definitely would recommend this tattoo studio!",
    name: 'D.K B.',
    date: 'Aug 2025',
    rating: 5,
    image: '/DK Profile pic.png',
    service: 'Ear piercing, Tattoos',
    style: '',
  },
  {
    text: "Linus has always been my go to tattoo artist love his work also appreciate the fact that he's so down to earth… proud he's making it big … lots of love to him and team",
    name: 'Ankunda Lizzie',
    date: 'Jan 2025',
    rating: 5,
    image: '/Ankunda profile pic.png',
    service: 'Tattoos',
    style: '',
  },
  {
    text: "Loved the service and the professional care of the work! definitely coming back. Lisa and PC made a good team",
    name: 'Kathryn Laughery',
    date: 'Jan 2025',
    rating: 5,
    image: '/kathryn profile pic.png',
    service: 'Tattoos',
    style: '',
  },
  {
    text: "Getting the tattoo was quick and easy",
    name: 'Ampeire Edgar',
    date: 'Dec 2025',
    rating: 5,
    image: '/Ampeire Edgar profile pic.png',
    service: 'Tattoos',
    style: '',
  },
];

const Reviews = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextReview = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  return (
    <section className="py-24 md:py-32 bg-background" ref={ref}>
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center mb-16"
        >
          <span className="section-label mb-4 block">Reviews</span>
          <h2 className="section-title">
            Our Customers<br />Love Us
          </h2>
        </motion.div>

        {/* Reviews Carousel */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative overflow-hidden min-h-[300px] flex items-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ 
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.3 }
                }}
                className="text-center w-full"
              >
                {/* Star Rating */}
                <div className="flex items-center justify-center gap-1 mb-6">
                  {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <blockquote className="text-2xl md:text-3xl font-serif leading-relaxed mb-8 text-foreground italic">
                  "{reviews[currentIndex].text}"
                </blockquote>
                <motion.div 
                  className="flex items-center justify-center gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <img
                    src={reviews[currentIndex].image}
                    alt={reviews[currentIndex].name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-primary/30"
                  />
                  <div className="text-left">
                    <p className="font-serif text-lg">{reviews[currentIndex].name}</p>
                    <p className="text-sm text-muted-foreground">{reviews[currentIndex].date}</p>
                    {reviews[currentIndex].service && (
                      <p className="text-xs text-primary mt-1">
                        {reviews[currentIndex].service}
                        {reviews[currentIndex].style && ` • ${reviews[currentIndex].style}`}
                      </p>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <motion.button
              onClick={prevReview}
              whileHover={{ scale: 1.1, backgroundColor: 'hsl(var(--foreground))' }}
              whileTap={{ scale: 0.95 }}
              className="w-12 h-12 border border-muted-foreground/30 flex items-center justify-center hover:text-background transition-colors duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            <div className="flex gap-2">
              {reviews.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => {
                    setDirection(index > currentIndex ? 1 : -1);
                    setCurrentIndex(index);
                  }}
                  className="relative h-2 overflow-hidden"
                  whileHover={{ scale: 1.2 }}
                >
                  <motion.div
                    className="h-full bg-muted-foreground/30 rounded-full"
                    animate={{ width: index === currentIndex ? 24 : 8 }}
                    transition={{ duration: 0.3 }}
                  />
                  {index === currentIndex && (
                    <motion.div
                      className="absolute inset-0 bg-foreground rounded-full"
                      layoutId="activeDot"
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </motion.button>
              ))}
            </div>
            <motion.button
              onClick={nextReview}
              whileHover={{ scale: 1.1, backgroundColor: 'hsl(var(--foreground))' }}
              whileTap={{ scale: 0.95 }}
              className="w-12 h-12 border border-muted-foreground/30 flex items-center justify-center hover:text-background transition-colors duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>

        {/* View All Link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <motion.a 
            href="https://www.google.com/search?sca_esv=dcd0e9e2cb7a98a2&sxsrf=AE3TifNJrQx5LZvEAS7AEF-qKbck3eWJDQ:1767467685870&si=AMgyJEtREmoPL4P1I5IDCfuA8gybfVI2d5Uj7QMwYCZHKDZ-Ey9Qxc09Dv8jwvoZF3G4CfNctWSS_seE88mbrVsOKnf9dQAh43g1GXOrnQfH3zJ0ME1TYglxDQHOAEib6p7zbK_medZ2LddOnpUWgTgkQ7_ix5m1FQ%3D%3D&q=LinusTats+Tattoo+Studio+Reviews&sa=X&ved=2ahUKEwiGz8WcivCRAxVJKvsDHT8NPGQQ0bkNegQIJBAD&biw=1470&bih=713&dpr=2"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-foreground group"
            whileHover={{ x: 5 }}
            transition={{ duration: 0.2 }}
          >
            Read More Reviews on Google
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Reviews;
