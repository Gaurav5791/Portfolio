import { useEffect } from 'react';
import Lenis from 'lenis';
import Header from './components/Header/Header';
import HeroSection from './components/HeroSection/HeroSection';
import AboutSection from './components/AboutSection/AboutSection';
import ServicesSection from './components/ServicesSection/ServicesSection';
import ProjectsSection from './components/ProjectsSection/ProjectsSection';
import CareerSection from './components/CareerSection/CareerSection';
import EducationSection from './components/EducationSection/EducationSection';
import ContactSection from './components/ContactSection/ContactSection';
import Footer from './components/Footer/Footer';
import CustomCursor from './components/CustomCursor';
import FloatingDock from './components/FloatingDock';
import LiveBackground from './components/LiveBackground';
import ThemeTransitionOverlay from './components/ThemeTransitionOverlay';
import ScrollProgress from './components/ScrollProgress';

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-zinc-200 selection:text-black dark:selection:bg-zinc-800 dark:selection:text-white cursor-none transition-colors duration-500">
      <ThemeTransitionOverlay />
      <LiveBackground />
      <CustomCursor />
      <ScrollProgress />
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <CareerSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingDock />
    </div>
  );
}