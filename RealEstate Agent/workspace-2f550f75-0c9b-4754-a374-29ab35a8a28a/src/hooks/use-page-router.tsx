'use client';

import { useState, useCallback, createContext, useContext } from 'react';
import type { PageName } from '@/lib/data';

interface PageRouterContextType {
  currentPage: PageName;
  navigate: (page: PageName) => void;
}

const PageRouterContext = createContext<PageRouterContextType>({
  currentPage: 'home',
  navigate: () => {},
});

export function usePageRouter() {
  return useContext(PageRouterContext);
}

export function PageRouterProvider({ children }: { children: React.ReactNode }) {
  const [currentPage, setCurrentPage] = useState<PageName>('home');

  const navigate = useCallback((page: PageName) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <PageRouterContext.Provider value={{ currentPage, navigate }}>
      {children}
    </PageRouterContext.Provider>
  );
}
