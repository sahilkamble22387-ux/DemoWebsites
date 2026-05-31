'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import { ArrowRight, Bed, Bath, Square, Quote, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { usePageRouter } from '@/hooks/use-page-router';
import { properties, testimonials, stats } from '@/lib/data';

function AnimatedCounter({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}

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

export function HomePage() {
  const { navigate } = usePageRouter();
  const featuredProperties = properties.filter((p) => p.featured);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero.png"
            alt="Luxury mansion exterior"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Badge className="mb-6 bg-[#C8A96E]/20 text-[#C8A96E] border-[#C8A96E]/30 rounded-none px-4 py-1.5 text-sm font-normal tracking-wider">
              DUBAI LUXURY REAL ESTATE / RERA CERTIFIED
            </Badge>
          </motion.div>

          <motion.h1
            className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Trusted by
            <br />
            Dubai&apos;s <span className="text-[#C8A96E]">Finest</span>
          </motion.h1>

          <motion.p
            className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Private advisory for buyers, sellers, and investors across Palm Jumeirah,
            Downtown Dubai, Emirates Hills, Dubai Hills, DIFC, and Bluewaters.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Button
              onClick={() => navigate('listings')}
              className="bg-[#C8A96E] text-white hover:bg-[#B8955A] rounded-none px-8 py-6 text-base tracking-wide"
              size="lg"
            >
              View Private Listings
              <ArrowRight className="ml-2 size-4" />
            </Button>
            <Button
              onClick={() => navigate('contact')}
              variant="outline"
              className="border-white/40 text-white hover:bg-white/10 rounded-none px-8 py-6 text-base tracking-wide bg-transparent"
              size="lg"
            >
              WhatsApp Marcus
            </Button>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center p-1.5">
            <div className="w-1 h-2 bg-white/60 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-20 bg-white border-b border-[#E8E4DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <SectionReveal key={stat.label} delay={index * 0.1}>
                <div className="text-center">
                  <div className="font-serif text-3xl md:text-4xl text-[#1B1B1B] mb-2">
                    <AnimatedCounter
                      value={stat.value}
                      prefix={stat.prefix || ''}
                      suffix={stat.suffix || ''}
                    />
                  </div>
                  <p className="text-[#7D8471] text-sm tracking-wide uppercase">
                    {stat.label}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="text-center mb-14">
              <Badge className="mb-4 bg-[#C8A96E]/10 text-[#C8A96E] border-[#C8A96E]/20 rounded-none px-3 py-1 text-xs tracking-wider font-normal">
                CURRENT MANDATES
              </Badge>
              <h2 className="font-serif text-3xl md:text-4xl text-[#1B1B1B] mb-4">
                Properties Marcus Is Representing
              </h2>
              <p className="text-[#7D8471] max-w-xl mx-auto">
                A focused selection of Dubai homes personally managed by Marcus.
              </p>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {featuredProperties.map((property, index) => (
              <SectionReveal key={property.id} delay={index * 0.15}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="overflow-hidden border-[#E8E4DF] rounded-none hover:shadow-xl transition-shadow duration-300">
                    <div className="relative h-64 overflow-hidden">
                      <Image
                        src={property.image}
                        alt={property.title}
                        fill
                        className="object-cover transition-transform duration-500 hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-[#C8A96E] text-white rounded-none text-xs tracking-wider">
                          {property.category}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <p className="font-serif text-2xl text-[#C8A96E] mb-2">
                        {property.price}
                      </p>
                      <h3 className="font-semibold text-[#1B1B1B] text-lg mb-1">
                        {property.title}
                      </h3>
                      <p className="text-[#7D8471] text-sm mb-4">
                        {property.address}, {property.city}
                      </p>
                      <div className="flex items-center gap-4 text-[#7D8471] text-sm">
                        <div className="flex items-center gap-1.5">
                          <Bed className="size-4" />
                          <span>{property.beds} Beds</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Bath className="size-4" />
                          <span>{property.baths} Baths</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Square className="size-4" />
                          <span>{property.sqft} sqft</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </SectionReveal>
            ))}
          </div>

          <SectionReveal delay={0.4}>
            <div className="text-center mt-12">
              <Button
                onClick={() => navigate('listings')}
                variant="outline"
                className="border-[#1B1B1B] text-[#1B1B1B] hover:bg-[#1B1B1B] hover:text-white rounded-none px-8 py-5 tracking-wide"
              >
                View All Listings
                <ChevronRight className="ml-1 size-4" />
              </Button>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="text-center mb-14">
              <Badge className="mb-4 bg-[#C8A96E]/10 text-[#C8A96E] border-[#C8A96E]/20 rounded-none px-3 py-1 text-xs tracking-wider font-normal">
                CLIENT WORDS
              </Badge>
              <h2 className="font-serif text-3xl md:text-4xl text-[#1B1B1B] mb-4">
                What Marcus&apos;s Clients Say
              </h2>
              <p className="text-[#7D8471] max-w-xl mx-auto">
                Calm advice, careful negotiation, and direct access from first call to final handover.
              </p>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((testimonial, index) => (
              <SectionReveal key={testimonial.id} delay={index * 0.15}>
                <Card className="border-[#E8E4DF] rounded-none p-6 hover:shadow-lg transition-shadow duration-300">
                  <Quote className="size-8 text-[#C8A96E]/40 mb-4" />
                  <p className="text-[#1B1B1B]/80 leading-relaxed mb-6 italic">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#C8A96E]/10 flex items-center justify-center">
                      <span className="text-[#C8A96E] text-sm font-semibold">
                        {testimonial.avatar}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-[#1B1B1B]">
                        {testimonial.name}
                      </p>
                      <p className="text-xs text-[#7D8471]">{testimonial.role}</p>
                    </div>
                  </div>
                </Card>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-[#1B1B1B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="text-center">
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white mb-6">
                Ready to Buy, Sell or <span className="text-[#C8A96E]">Invest in Dubai?</span>
              </h2>
              <p className="text-white/60 max-w-xl mx-auto mb-10 text-lg">
                No pressure. No jargon. Just a direct conversation about the next right move.
              </p>
              <Button
                onClick={() => navigate('contact')}
                className="bg-[#C8A96E] text-white hover:bg-[#B8955A] rounded-none px-10 py-6 text-base tracking-wide"
                size="lg"
              >
                Speak With Marcus
                <ArrowRight className="ml-2 size-4" />
              </Button>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
