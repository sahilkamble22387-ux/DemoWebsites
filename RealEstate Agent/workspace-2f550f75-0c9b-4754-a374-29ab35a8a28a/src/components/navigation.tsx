'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { usePageRouter } from '@/hooks/use-page-router';
import { navLinks, type PageName } from '@/lib/data';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';

export function Navigation() {
  const { currentPage, navigate } = usePageRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isTransparent = currentPage === 'home' && !scrolled;

  const handleNav = (page: PageName) => {
    navigate(page);
    setMobileOpen(false);
  };

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isTransparent
          ? 'bg-transparent'
          : 'bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E8E4DF]'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            onClick={() => handleNav('home')}
            className="flex items-center gap-3 group"
          >
            <span
              className={`font-serif text-xl md:text-2xl tracking-wide transition-colors duration-300 ${
                isTransparent ? 'text-white' : 'text-[#1B1B1B]'
              }`}
            >
              Marcus
            </span>
            <span
              className={`font-serif text-xl md:text-2xl tracking-wide transition-colors duration-300 ${
                isTransparent ? 'text-[#C8A96E]' : 'text-[#C8A96E]'
              }`}
            >
              Sterling
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.page}
                onClick={() => handleNav(link.page)}
                className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-300 ${
                  isTransparent
                    ? currentPage === link.page
                      ? 'text-[#C8A96E]'
                      : 'text-white/80 hover:text-white'
                    : currentPage === link.page
                    ? 'text-[#C8A96E]'
                    : 'text-[#1B1B1B]/70 hover:text-[#1B1B1B]'
                }`}
              >
                {link.name}
                {currentPage === link.page && (
                  <motion.div
                    className="absolute bottom-0 left-4 right-4 h-[2px] bg-[#C8A96E]"
                    layoutId="activeNav"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* CTA + Mobile Menu */}
          <div className="flex items-center gap-3">
            <Button
              onClick={() => handleNav('contact')}
              className={`hidden md:flex items-center gap-2 rounded-none text-sm font-medium transition-all duration-300 ${
                isTransparent
                  ? 'bg-[#C8A96E] text-white hover:bg-[#B8955A]'
                  : 'bg-[#1B1B1B] text-white hover:bg-[#1B1B1B]/90'
              }`}
              size="sm"
            >
              <Phone className="size-3.5" />
              Contact
            </Button>

            {/* Mobile Menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={`md:hidden transition-colors duration-300 ${
                    isTransparent ? 'text-white hover:text-white/80' : 'text-[#1B1B1B]'
                  }`}
                >
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-[#FAF8F5]">
                <SheetHeader>
                  <SheetTitle className="font-serif text-xl tracking-wide text-left">
                    <span className="text-[#1B1B1B]">Marcus </span>
                    <span className="text-[#C8A96E]">Sterling</span>
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-1 mt-6">
                  {navLinks.map((link, index) => (
                    <motion.button
                      key={link.page}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => handleNav(link.page)}
                      className={`flex items-center px-4 py-3 text-base font-medium tracking-wide rounded-md transition-colors ${
                        currentPage === link.page
                          ? 'text-[#C8A96E] bg-[#C8A96E]/10'
                          : 'text-[#1B1B1B] hover:text-[#C8A96E] hover:bg-[#C8A96E]/5'
                      }`}
                    >
                      {link.name}
                    </motion.button>
                  ))}
                </div>
                <div className="mt-8 px-4">
                  <Button
                    onClick={() => handleNav('contact')}
                    className="w-full bg-[#C8A96E] text-white hover:bg-[#B8955A] rounded-none"
                  >
                    <Phone className="size-4 mr-2" />
                    Get In Touch
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
