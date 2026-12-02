import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FirebaseProvider } from './contexts/FirebaseContext';
import { Header } from './components/Header';
import { HeroVideoBackground } from './components/HeroVideoBackground';
import { AboutSection } from './components/AboutSection';
import { WholesaleB2BSection } from './components/WholesaleB2BSection';
import { StoreLocationSection } from './components/StoreLocationSection';
import { InstagramSocialSection } from './components/InstagramSocialSection';
import { FAQContactSection } from './components/FAQContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { QuotesDrawer } from './components/QuotesDrawer';

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.065,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.1,
      autoRaf: true,
      allowNestedScroll: true,
      respectReducedMotion: true,
    });

    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'inicio') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, {
          duration: 1.25,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const el = document.getElementById(sectionId);
    if (!el) return;

    const headerEl = document.querySelector('header');
    const drawerEl = headerEl?.querySelector('[data-mobile-drawer]');
    const headerHeight = headerEl
      ? Math.round(
          headerEl.getBoundingClientRect().height -
            (drawerEl ? drawerEl.getBoundingClientRect().height : 0)
        )
      : 88;

    const contentEl = el.querySelector<HTMLElement>('.site-container') ?? el;
    const contentRect = contentEl.getBoundingClientRect();
    const contentTop = contentRect.top + window.scrollY;
    const contentHeight = contentRect.height;
    const availableHeight = window.innerHeight - headerHeight;

    const topGap =
      contentHeight <= availableHeight - 24
        ? Math.min(34, Math.max(16, Math.round((availableHeight - contentHeight) * 0.4)))
        : 20;

    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const targetY = Math.max(0, Math.min(Math.round(contentTop - headerHeight - topGap), maxScroll));

    if (lenisRef.current) {
      lenisRef.current.resize();
      lenisRef.current.scrollTo(targetY, {
        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  return (
    <ErrorBoundary>
      <FirebaseProvider>
        <div className="min-h-screen overflow-x-clip bg-white text-slate-900 font-sans antialiased selection:bg-yellow-400 selection:text-purple-950">
          {/* Header Bar */}
          <Header onNavigate={scrollToSection} />

          {/* Hero Section */}
          <div id="inicio">
            <HeroVideoBackground
              onExploreMenu={() => scrollToSection('sobre')}
              onWholesaleClick={() => scrollToSection('atacado')}
              onStoreClick={() => scrollToSection('loja')}
            />
          </div>

          {/* About Company / History Since 2019 */}
          <AboutSection />

          {/* Wholesale & B2B / Profit Simulator */}
          <WholesaleB2BSection />

          {/* Self-Service Store & Factory Locations */}
          <StoreLocationSection />

          {/* Instagram Social Feed */}
          <InstagramSocialSection />

          {/* FAQ & Quick Contact */}
          <FAQContactSection />

          {/* Footer */}
          <Footer onNavigate={scrollToSection} />

          {/* Floating WhatsApp Action Button */}
          <FloatingWhatsAppButton />

          {/* Saved Quotes & Google Account Drawer */}
          <QuotesDrawer />
        </div>
      </FirebaseProvider>
    </ErrorBoundary>
  );
}
