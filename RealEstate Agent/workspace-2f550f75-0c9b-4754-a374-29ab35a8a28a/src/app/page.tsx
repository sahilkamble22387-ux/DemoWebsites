'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LoadingScreen } from '@/components/loading-screen';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { HomePage } from '@/components/pages/home-page';
import { ListingsPage } from '@/components/pages/listings-page';
import { AboutPage } from '@/components/pages/about-page';
import { ServicesPage } from '@/components/pages/services-page';
import { GalleryPage } from '@/components/pages/gallery-page';
import { ContactPage } from '@/components/pages/contact-page';
import { PageRouterProvider, usePageRouter } from '@/hooks/use-page-router';
import type { PageName } from '@/lib/data';

function PageContent() {
  const { currentPage } = usePageRouter();

  const pageComponents: Record<PageName, React.ComponentType> = {
    home: HomePage,
    listings: ListingsPage,
    about: AboutPage,
    services: ServicesPage,
    gallery: GalleryPage,
    contact: ContactPage,
  };

  const PageComponent = pageComponents[currentPage];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            <PageComponent />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

export default function Home() {
  const [loading, setLoading] = useState(true);

  const handleLoadingComplete = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <PageRouterProvider>
      <AnimatePresence>
        {loading && <LoadingScreen onComplete={handleLoadingComplete} />}
      </AnimatePresence>
      {!loading && <PageContent />}
    </PageRouterProvider>
  );
}
