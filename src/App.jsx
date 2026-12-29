import React, { useCallback, useEffect, useState } from 'react';
import { PortfolioProvider } from './context/PortfolioContext';
import Navbar from './components/Header/Navbar';
import Hero from './components/Header/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer/Footer';
import ScrollToTop from './components/ScrollToTop';
import Preloader from './components/Preloader';
import AdminGate from './components/Admin/AdminGate';

const checkIsAdminRoute = () =>
  window.location.hash === '#/admin' || window.location.pathname === '/admin';

const App = () => {
  const [isAdmin, setIsAdmin] = useState(checkIsAdminRoute);
  const [showPreloader, setShowPreloader] = useState(() => !checkIsAdminRoute());

  const handlePreloaderDone = useCallback(() => {
    setShowPreloader(false);
  }, []);

  useEffect(() => {
    const syncRoute = () => setIsAdmin(checkIsAdminRoute());
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const openAdmin = () => {
    window.location.hash = '#/admin';
    window.scrollTo(0, 0);
    setIsAdmin(true);
  };

  const openPortfolio = () => {
    if (window.location.pathname === '/admin') {
      window.history.pushState({}, '', '/');
    } else {
      window.location.hash = '';
    }
    window.scrollTo(0, 0);
    setIsAdmin(false);
  };

  return (
    <PortfolioProvider>
      {isAdmin ? (
        <AdminGate onBack={openPortfolio} />
      ) : (
        <div className="bg-[#11071f] scroll-smooth selection:bg-[#a362ff]/30 selection:text-white">
          {showPreloader && <Preloader onDone={handlePreloaderDone} />}
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Resume />
            <Contact />
          </main>
          <Footer onOpenAdmin={openAdmin} />
          <ScrollToTop />
        </div>
      )}
    </PortfolioProvider>
  );
};

export default App;
