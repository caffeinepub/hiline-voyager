import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Services from './components/Services';
import Experience from './components/Experience';
import BookingForm from './components/BookingForm';
import About from './components/About';
import Contact from './components/Contact';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation />
      <main>
        <Hero />
        <Services />
        <Experience />
        <BookingForm />
        <About />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
