'use client';

import { usePageRouter } from '@/hooks/use-page-router';
import { navLinks, contactInfo, type PageName } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Instagram, Facebook, Linkedin, ArrowRight, MapPin, Phone, Mail } from 'lucide-react';

export function Footer() {
  const { navigate } = usePageRouter();

  const handleNav = (page: PageName) => {
    navigate(page);
  };

  return (
    <footer className="bg-[#1B1B1B] text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <span className="font-serif text-2xl tracking-wide">Marcus </span>
              <span className="font-serif text-2xl tracking-wide text-[#C8A96E]">Sterling</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Personal Dubai luxury real estate advisory across Palm Jumeirah, Downtown, Emirates Hills, Dubai Hills, DIFC, and Bluewaters.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-[#C8A96E] hover:border-[#C8A96E] transition-colors"
              >
                <Instagram className="size-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-[#C8A96E] hover:border-[#C8A96E] transition-colors"
              >
                <Facebook className="size-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-[#C8A96E] hover:border-[#C8A96E] transition-colors"
              >
                <Linkedin className="size-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.page}
                  onClick={() => handleNav(link.page)}
                  className="text-white/60 text-sm hover:text-[#C8A96E] transition-colors text-left"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg mb-4">Contact</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2 text-white/60 text-sm">
                <MapPin className="size-4 mt-0.5 shrink-0 text-[#C8A96E]" />
                <span>{contactInfo.address}<br />{contactInfo.city}</span>
              </div>
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <Phone className="size-4 shrink-0 text-[#C8A96E]" />
                <span>{contactInfo.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <Mail className="size-4 shrink-0 text-[#C8A96E]" />
                <span>{contactInfo.email}</span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif text-lg mb-4">Newsletter</h4>
            <p className="text-white/60 text-sm mb-4">
              Receive private market notes and new mandate alerts from Marcus.
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/40 rounded-none h-10 text-sm"
              />
              <Button
                className="bg-[#C8A96E] text-white hover:bg-[#B8955A] rounded-none h-10 px-3 shrink-0"
              >
                <ArrowRight className="size-4" />
              </Button>
            </div>
          </div>
        </div>

        <Separator className="my-10 bg-white/10" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-white/40 text-sm">
          <p>&copy; {new Date().getFullYear()} Marcus Sterling. RERA Certified / License DXB-19834.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white/60 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/60 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
