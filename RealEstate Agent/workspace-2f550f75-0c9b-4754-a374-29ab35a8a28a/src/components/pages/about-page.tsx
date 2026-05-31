'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import { Award, Shield, Heart, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { agent } from '@/lib/data';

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

export function AboutPage() {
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
              ABOUT MARCUS
            </Badge>
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#1B1B1B] mb-4">
              Meet Marcus Sterling
            </h1>
            <p className="text-[#7D8471] max-w-xl text-lg">
              Senior Property Consultant for Dubai&apos;s ultra-luxury residential and off-plan market.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Agent Profile */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image */}
            <SectionReveal>
              <div className="relative">
                <div className="relative aspect-[3/4] max-w-md mx-auto lg:mx-0 overflow-hidden">
                  <Image
                    src={agent.image}
                    alt={agent.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                {/* Decorative frame */}
                <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-[#C8A96E] -z-10 max-w-md mx-auto lg:mx-0" />
              </div>
            </SectionReveal>

            {/* Bio */}
            <SectionReveal delay={0.2}>
              <div>
                <p className="text-[#C8A96E] text-sm tracking-[0.2em] uppercase mb-2">
                  {agent.title}
                </p>
                <h2 className="font-serif text-3xl md:text-4xl text-[#1B1B1B] mb-6">
                  {agent.name}
                </h2>
                <p className="text-[#1B1B1B]/80 leading-relaxed mb-4">
                  {agent.bio}
                </p>
                <p className="text-[#1B1B1B]/80 leading-relaxed mb-8">
                  {agent.bio2}
                </p>

                <Separator className="my-8 bg-[#E8E4DF]" />

                {/* Philosophy */}
                <div className="bg-[#FAF8F5] p-6 border-l-4 border-[#C8A96E]">
                  <p className="text-[#1B1B1B]/70 italic leading-relaxed text-sm">
                    &ldquo;{agent.philosophy}&rdquo;
                  </p>
                  <p className="text-[#C8A96E] text-sm mt-3 font-medium">— Marcus Sterling</p>
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-[#C8A96E]/10 text-[#C8A96E] border-[#C8A96E]/20 rounded-none px-3 py-1 text-xs tracking-wider font-normal">
                CREDENTIALS
              </Badge>
              <h2 className="font-serif text-3xl md:text-4xl text-[#1B1B1B]">
                Credentials & Market Access
              </h2>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.15}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
              {agent.credentials.map((credential, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 bg-[#FAF8F5] rounded-sm"
                >
                  <Shield className="size-5 text-[#C8A96E] shrink-0 mt-0.5" />
                  <span className="text-[#1B1B1B] text-sm leading-relaxed">{credential}</span>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Awards */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-[#C8A96E]/10 text-[#C8A96E] border-[#C8A96E]/20 rounded-none px-3 py-1 text-xs tracking-wider font-normal">
                RECOGNITION
              </Badge>
              <h2 className="font-serif text-3xl md:text-4xl text-[#1B1B1B]">
                Recognition & Trust Signals
              </h2>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {agent.awards.map((award, index) => (
              <SectionReveal key={index} delay={index * 0.1}>
                <motion.div
                  className="flex items-start gap-4 p-6 bg-white border border-[#E8E4DF] hover:border-[#C8A96E] transition-colors duration-300"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="w-10 h-10 rounded-full bg-[#C8A96E]/10 flex items-center justify-center shrink-0">
                    <Award className="size-5 text-[#C8A96E]" />
                  </div>
                  <p className="text-[#1B1B1B] font-medium text-sm leading-relaxed">{award}</p>
                </motion.div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interior Image */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="relative h-64 md:h-96 overflow-hidden">
              <Image
                src="/images/about.png"
                alt="Luxury interior design"
                fill
                className="object-cover"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <p className="font-serif text-2xl md:text-3xl mb-2">Dubai, handled with discretion</p>
                  <p className="text-white/80 text-sm tracking-wider">PALM / DOWNTOWN / EMIRATES HILLS</p>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
