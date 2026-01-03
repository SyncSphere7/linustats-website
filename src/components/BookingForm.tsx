import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Phone, MapPin, Clock, Mail } from 'lucide-react';

const BookingForm = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [isAgeVerified, setIsAgeVerified] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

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
        duration: 0.6,
        ease: "easeOut" as const
      }
    }
  };

  const inputVariants = {
    focus: { 
      borderColor: 'hsl(var(--foreground))',
      transition: { duration: 0.2 }
    },
    blur: {
      borderColor: 'hsl(var(--muted-foreground) / 0.3)',
      transition: { duration: 0.2 }
    }
  };

  return (
    <section id="book" className="py-24 md:py-32 bg-secondary/30" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Column - Info */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.h2 
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-6xl font-serif lowercase tracking-wider mb-12"
            >
              book now with<br />linustats
            </motion.h2>

            <div className="space-y-8">
              {[
                { icon: Phone, label: 'Phone number:', value: '+256-755-817-178 / +256-777-017-284', isPhone: true },
                { icon: MapPin, label: 'Address:', value: 'Plot 1 Bukoto Street, Kamwokya, Kampala, Uganda' },
                { icon: Clock, label: 'Studio Hours:', value: 'Monday to Sunday', subValue: '8:00 am - 10:00 pm' },
                { icon: Mail, label: 'Email:', value: 'bookings@linustattoostudio.com', isLink: true },
              ].map((item, index) => (
                <motion.div 
                  key={item.label}
                  variants={itemVariants}
                  className="flex items-start gap-4 group"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <item.icon className="w-5 h-5 text-muted-foreground mt-1 group-hover:text-primary transition-colors duration-300" />
                  <div>
                    <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">{item.label}</p>
                    {item.isLink ? (
                      <a href={`mailto:${item.value}`} className="text-lg hover:text-primary transition-colors duration-300">
                        {item.value}
                      </a>
                    ) : item.isPhone ? (
                      <a href="tel:+256755817178" className="text-lg hover:text-primary transition-colors duration-300">
                        {item.value}
                      </a>
                    ) : (
                      <>
                        <p className="text-lg">{item.value}</p>
                        {item.subValue && <p className="text-lg">{item.subValue}</p>}
                      </>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {['Full Name', 'Email'].map((field) => (
                  <motion.div key={field}>
                    <label className="block text-sm text-muted-foreground uppercase tracking-wider mb-2">
                      {field} *
                    </label>
                    <motion.input
                      type={field === 'Email' ? 'email' : 'text'}
                      required
                      className="w-full bg-transparent border-b border-muted-foreground/30 py-3 focus:outline-none transition-colors duration-300"
                      variants={inputVariants}
                      animate={focusedField === field ? 'focus' : 'blur'}
                      onFocus={() => setFocusedField(field)}
                      onBlur={() => setFocusedField(null)}
                      whileFocus={{ scale: 1.01 }}
                    />
                  </motion.div>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-muted-foreground uppercase tracking-wider mb-2">
                    Phone *
                  </label>
                  <motion.input
                    type="tel"
                    required
                    className="w-full bg-transparent border-b border-muted-foreground/30 py-3 focus:outline-none focus:border-foreground transition-colors duration-300"
                    whileFocus={{ scale: 1.01 }}
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground uppercase tracking-wider mb-2">
                    Service *
                  </label>
                  <motion.select
                    required
                    className="w-full bg-transparent border-b border-muted-foreground/30 py-3 focus:outline-none focus:border-foreground transition-colors duration-300 appearance-none cursor-pointer"
                    whileHover={{ borderColor: 'hsl(var(--foreground))' }}
                  >
                    <option value="" className="bg-background">Select…</option>
                    <option value="tattoos" className="bg-background">Tattoos (Permanent/Temporary)</option>
                    <option value="piercings" className="bg-background">Piercings</option>
                    <option value="eyebrow-tattooing" className="bg-background">Eyebrow Tattooing</option>
                    <option value="tattoo-removal" className="bg-background">Tattoo Removal</option>
                    <option value="tattoo-recovery" className="bg-background">Tattoo Recovery & Cover-ups</option>
                    <option value="body-art" className="bg-background">Body Art</option>
                  </motion.select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-muted-foreground uppercase tracking-wider mb-2">
                    Artist *
                  </label>
                  <motion.select
                    required
                    className="w-full bg-transparent border-b border-muted-foreground/30 py-3 focus:outline-none focus:border-foreground transition-colors duration-300 appearance-none cursor-pointer"
                    whileHover={{ borderColor: 'hsl(var(--foreground))' }}
                  >
                    <option value="" className="bg-background">Select…</option>
                    <option value="linus" className="bg-background">Linus</option>
                  </motion.select>
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground uppercase tracking-wider mb-2">
                    Body Placement *
                  </label>
                  <motion.select
                    required
                    className="w-full bg-transparent border-b border-muted-foreground/30 py-3 focus:outline-none focus:border-foreground transition-colors duration-300 appearance-none cursor-pointer"
                    whileHover={{ borderColor: 'hsl(var(--foreground))' }}
                  >
                    <option value="" className="bg-background">Select…</option>
                    <option value="arm" className="bg-background">Arm</option>
                    <option value="leg" className="bg-background">Leg</option>
                    <option value="chest" className="bg-background">Chest</option>
                    <option value="back" className="bg-background">Back</option>
                  </motion.select>
                </div>
              </div>

              <div>
                <label className="block text-sm text-muted-foreground uppercase tracking-wider mb-2">
                  Inspiration *
                </label>
                <motion.input
                  type="text"
                  required
                  className="w-full bg-transparent border-b border-muted-foreground/30 py-3 focus:outline-none focus:border-foreground transition-colors duration-300"
                  whileFocus={{ scale: 1.01 }}
                />
              </div>

              <div>
                <label className="block text-sm text-muted-foreground uppercase tracking-wider mb-2">
                  Description
                </label>
                <motion.textarea
                  rows={4}
                  className="w-full bg-transparent border-b border-muted-foreground/30 py-3 focus:outline-none focus:border-foreground transition-colors duration-300 resize-none"
                  whileFocus={{ scale: 1.01 }}
                />
              </div>

              <motion.div 
                className="flex items-center gap-3"
                whileHover={{ x: 3 }}
                transition={{ duration: 0.2 }}
              >
                <motion.input
                  type="checkbox"
                  id="age"
                  required
                  checked={isAgeVerified}
                  onChange={(e) => setIsAgeVerified(e.target.checked)}
                  className="w-5 h-5 border border-muted-foreground/30 bg-transparent appearance-none cursor-pointer checked:bg-foreground transition-colors duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                />
                <label htmlFor="age" className="text-sm text-muted-foreground cursor-pointer">
                  I verify that I am 18 years or older *
                </label>
              </motion.div>

              <motion.button
                type="submit"
                className="w-full py-4 bg-foreground text-background text-sm uppercase tracking-widest font-medium"
                whileHover={{ scale: 1.02, backgroundColor: 'hsl(var(--primary))' }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                Submit
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
