'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Heart, MessageCircle, Instagram, X, ZoomIn } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { galleryImages, instagramPosts } from '@/lib/data';

function SectionReveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, ease: 'easeOut', delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedAlt, setSelectedAlt] = useState('');

  const openImage = (src: string, alt: string) => {
    setSelectedImage(src);
    setSelectedAlt(alt);
  };

  const closeImage = () => {
    setSelectedImage(null);
    setSelectedAlt('');
  };

  return (
    <div className="pt-20 md:pt-24">
      {/* Header */}
      <section className="py-12 md:py-16 bg-white border-b border-[#E8E4DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-[#C8A96E]/10 text-[#C8A96E] border-[#C8A96E]/20 rounded-none px-3 py-1 text-xs tracking-wider font-normal">
              VISUAL TOUR
            </Badge>
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#1B1B1B] mb-4">
              Gallery
            </h1>
            <p className="text-[#7D8471] max-w-xl text-lg">
              A visual edit of the homes, interiors, and private views represented across Marcus&apos;s Dubai network.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[240px]">
            {galleryImages.map((image, index) => (
              <SectionReveal
                key={image.id}
                delay={index * 0.08}
                className={image.span}
              >
                <motion.div
                  className="relative overflow-hidden cursor-pointer group h-full"
                  whileHover={{ scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => openImage(image.src, image.alt)}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                    <ZoomIn className="size-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </motion.div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="text-center mb-14">
              <Badge className="mb-4 bg-[#C8A96E]/10 text-[#C8A96E] border-[#C8A96E]/20 rounded-none px-3 py-1 text-xs tracking-wider font-normal">
                SOCIAL
              </Badge>
              <div className="flex items-center justify-center gap-2 mb-4">
                <Instagram className="size-5 text-[#C8A96E]" />
                <h2 className="font-serif text-3xl md:text-4xl text-[#1B1B1B]">
                  Follow @marcussterling
                </h2>
              </div>
              <p className="text-[#7D8471] max-w-xl mx-auto">
                Market notes, private listings, and design details from Dubai&apos;s most desirable addresses.
              </p>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {instagramPosts.map((post, index) => (
              <SectionReveal key={post.id} delay={index * 0.08}>
                <motion.a
                  href="#"
                  className="relative aspect-square overflow-hidden group block"
                  whileHover={{ scale: 0.97 }}
                  transition={{ duration: 0.2 }}
                >
                  <Image
                    src={post.image}
                    alt={post.caption}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  />
                  {/* Instagram overlay on hover */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-300 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100">
                    <div className="flex items-center gap-4 text-white text-sm">
                      <div className="flex items-center gap-1">
                        <Heart className="size-4 fill-white" />
                        <span>{post.likes}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageCircle className="size-4" />
                      </div>
                    </div>
                  </div>
                </motion.a>
              </SectionReveal>
            ))}
          </div>

          <SectionReveal delay={0.3}>
            <div className="text-center mt-10">
              <a
                href="#"
                className="inline-flex items-center gap-2 text-[#C8A96E] hover:text-[#B8955A] transition-colors font-medium tracking-wide"
              >
                <Instagram className="size-5" />
                Follow Marcus on Instagram
              </a>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-[200] bg-black/90 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeImage}
          >
            <motion.div
              className="relative max-w-5xl w-full max-h-[85vh] aspect-video"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selectedImage}
                alt={selectedAlt}
                fill
                className="object-contain"
                sizes="90vw"
              />
            </motion.div>
            <button
              onClick={closeImage}
              className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors"
            >
              <X className="size-8" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
