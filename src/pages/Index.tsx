import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Artists from '@/components/Artists';
import Services from '@/components/Services';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import BookingForm from '@/components/BookingForm';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';
import WhatsAppBubble from '@/components/WhatsAppBubble';

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation />
      <Hero />
      <About />
      <Artists />
      <Services />
      <Gallery />
      <Reviews />
      <BookingForm />
      <FAQ />
      <Footer />
      <WhatsAppBubble />
    </div>
  );
};

export default Index;
