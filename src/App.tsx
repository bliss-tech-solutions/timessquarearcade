import { useCallback, useEffect, useMemo, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppContext, type EnquiryOptions } from './lib/app-context';
import { refreshTriggers } from './lib/motion';
import { projects } from './data/projects';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Splash } from './components/Splash';
import { Cursor } from './components/Cursor';
import { PageTransition } from './components/PageTransition';
import { EnquiryModal } from './components/EnquiryModal';
import { FloatingActions } from './components/FloatingActions';
import { HomePage, HERO_SLIDES } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { NriPage } from './pages/NriPage';
import { CareerPage } from './pages/CareerPage';
import { FaqPage } from './pages/FaqPage';
import { NotFoundPage } from './pages/NotFoundPage';

const SPLASH_KEY = 'tsag-intro-seen';

export function App() {
  const [showSplash, setShowSplash] = useState(() => {
    try {
      return !sessionStorage.getItem(SPLASH_KEY);
    } catch {
      return true;
    }
  });
  const [introDone, setIntroDone] = useState(!showSplash);
  const [enquiry, setEnquiry] = useState<{ open: boolean } & EnquiryOptions>({ open: false });

  useEffect(() => {
    const onLoad = () => refreshTriggers(0);
    window.addEventListener('load', onLoad);
    document.fonts?.ready.then(() => refreshTriggers(0));
    return () => window.removeEventListener('load', onLoad);
  }, []);

  const openEnquiry = useCallback((opts: EnquiryOptions = {}) => setEnquiry({ open: true, ...opts }), []);
  const closeEnquiry = useCallback(() => setEnquiry((e) => ({ ...e, open: false })), []);
  const ctx = useMemo(() => ({ introDone, openEnquiry }), [introDone, openEnquiry]);

  return (
    <AppContext.Provider value={ctx}>
      <BrowserRouter>
        {showSplash && (
          <Splash
            preload={HERO_SLIDES.map((s) => s.image)}
            onExitStart={() => setIntroDone(true)}
            onDone={() => {
              try {
                sessionStorage.setItem(SPLASH_KEY, '1');
              } catch {
                /* private mode */
              }
              setIntroDone(true);
              setShowSplash(false);
            }}
          />
        )}
        <PageTransition />
        <Cursor />
        <Header />

        <main id="main">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/ongoing-projects" element={<Navigate to="/projects?status=ongoing" replace />} />
            <Route path="/completed-projects" element={<Navigate to="/projects?status=completed" replace />} />
            {projects.map((p) => (
              <Route key={p.slug} path={`/${p.slug}`} element={<ProjectDetailPage slug={p.slug} />} />
            ))}
            <Route path="/about-us" element={<AboutPage />} />
            <Route path="/our-mission" element={<Navigate to="/about-us#mission" replace />} />
            <Route path="/why-choose-us" element={<Navigate to="/about-us#why-us" replace />} />
            <Route path="/our-leaders" element={<Navigate to="/about-us#director" replace />} />
            <Route path="/awards-recognition" element={<Navigate to="/about-us#merits" replace />} />
            <Route path="/testimonials" element={<Navigate to="/about-us#testimonials" replace />} />
            <Route path="/contact-us" element={<ContactPage />} />
            <Route path="/nri" element={<NriPage />} />
            <Route path="/career" element={<CareerPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/home-8" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />
        <FloatingActions />
        <EnquiryModal open={enquiry.open} project={enquiry.project} intent={enquiry.intent} onClose={closeEnquiry} />
      </BrowserRouter>
    </AppContext.Provider>
  );
}

export default App;
