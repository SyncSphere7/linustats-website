import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'How do I book an appointment?',
    answer: 'You can book an appointment by filling out our online form, calling us directly at +256-755-817-178, via WhatsApp, or visiting us at Plot 1 Bukoto Street, Kamwokya. We also offer mobile tattoo services - we can come to you!',
  },
  {
    question: 'What should I do to prepare for my tattoo session?',
    answer: "Get a good night's sleep, eat a hearty meal, stay hydrated, and avoid alcohol for at least 24 hours before your appointment. Wear comfortable clothing that allows easy access to the area being tattooed.",
  },
  {
    question: 'How much does a tattoo cost?',
    answer: 'Pricing varies based on size, complexity, placement, and time required. Small tattoos start at 50,000 UGX, medium pieces around 150,000 UGX, and larger custom work from 250,000 UGX. Piercings start at 20,000 UGX. We offer free consultations!',
  },
  {
    question: 'What is your aftercare procedure?',
    answer: 'We provide detailed aftercare instructions with every tattoo. Generally, keep it clean, moisturized, and out of direct sunlight for 2-4 weeks. Avoid swimming and excessive sweating during the healing process. We also offer tattoo recovery services.',
  },
  {
    question: 'Do you accept walk-ins?',
    answer: 'Yes, we accept walk-ins based on artist availability! We\'re open Monday to Sunday, 8:00 AM - 10:00 PM. However, for custom work or specific designs, we recommend booking in advance to ensure you get the time and attention your piece deserves.',
  },
];

const FAQ = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut" as const
      }
    }
  };

  return (
    <section id="faq" className="py-24 md:py-32 bg-background" ref={ref}>
      <div className="container mx-auto px-6 max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center mb-16"
        >
          <span className="section-label mb-4 block">FAQ</span>
          <h2 className="section-title">
            Frequently<br />Asked Questions
          </h2>
        </motion.div>

        {/* FAQ List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-4"
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="border border-muted-foreground/20 overflow-hidden"
            >
              <motion.button
                onClick={() => toggleFaq(index)}
                className="w-full flex items-center justify-between p-6 text-left transition-colors duration-300"
                whileHover={{ backgroundColor: 'hsl(var(--secondary) / 0.5)' }}
              >
                <span className="text-lg font-serif pr-4">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  {openIndex === index ? (
                    <Minus className="w-5 h-5 text-primary" />
                  ) : (
                    <Plus className="w-5 h-5 text-muted-foreground" />
                  )}
                </motion.div>
              </motion.button>
              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                  >
                    <motion.p 
                      className="px-6 pb-6 text-muted-foreground leading-relaxed"
                      initial={{ y: -10 }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                    >
                      {faq.answer}
                    </motion.p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
