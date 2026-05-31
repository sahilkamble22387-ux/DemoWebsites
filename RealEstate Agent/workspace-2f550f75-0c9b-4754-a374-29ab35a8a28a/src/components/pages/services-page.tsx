'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Home, TrendingUp, Lightbulb, Building2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { usePageRouter } from '@/hooks/use-page-router';
import { services } from '@/lib/data';

const iconMap: Record<string, React.ElementType> = {
  home: Home,
  'trending-up': TrendingUp,
  lightbulb: Lightbulb,
  building: Building2,
};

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

export function ServicesPage() {
  const { navigate } = usePageRouter();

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
              ADVISORY
            </Badge>
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#1B1B1B] mb-4">
              How Marcus Works
            </h1>
            <p className="text-[#7D8471] max-w-xl text-lg">
              Personal, direct, and intentionally selective property advice for Dubai buyers, sellers, and investors.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {services.map((service, index) => {
              const IconComponent = iconMap[service.icon] || Home;
              return (
                <SectionReveal key={service.id} delay={index * 0.15}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="border-[#E8E4DF] rounded-none hover:shadow-xl transition-all duration-300 h-full group">
                      <CardContent className="p-8 md:p-10">
                        <div className="w-14 h-14 rounded-full bg-[#C8A96E]/10 flex items-center justify-center mb-6 group-hover:bg-[#C8A96E]/20 transition-colors duration-300">
                          <IconComponent className="size-7 text-[#C8A96E]" />
                        </div>
                        <h3 className="font-serif text-2xl text-[#1B1B1B] mb-4">
                          {service.title}
                        </h3>
                        <p className="text-[#1B1B1B]/70 leading-relaxed">
                          {service.description}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="text-center mb-14">
              <Badge className="mb-4 bg-[#C8A96E]/10 text-[#C8A96E] border-[#C8A96E]/20 rounded-none px-3 py-1 text-xs tracking-wider font-normal">
                THE PROCESS
              </Badge>
              <h2 className="font-serif text-3xl md:text-4xl text-[#1B1B1B] mb-4">
                Fewer steps. Better decisions.
              </h2>
              <p className="text-[#7D8471] max-w-xl mx-auto">
                A quiet structure for high-value property decisions.
              </p>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discovery', desc: 'A direct conversation about lifestyle, timing, budget, and risk.' },
              { step: '02', title: 'Shortlist', desc: 'A curated set of properties with honest reasons to view or avoid each one.' },
              { step: '03', title: 'Viewing', desc: 'Private tours, developer checks, pricing context, and negotiation strategy.' },
              { step: '04', title: 'Handover', desc: 'Contracts, transfer, keys, and post-close support handled without drama.' },
            ].map((item, index) => (
              <SectionReveal key={item.step} delay={index * 0.15}>
                <div className="text-center">
                  <div className="font-serif text-4xl text-[#C8A96E] mb-4">{item.step}</div>
                  <h3 className="font-semibold text-[#1B1B1B] text-lg mb-2">{item.title}</h3>
                  <p className="text-[#1B1B1B]/60 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-[#1B1B1B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="text-center">
              <h2 className="font-serif text-3xl md:text-4xl text-white mb-6">
                Ready to <span className="text-[#C8A96E]">Make a Move?</span>
              </h2>
              <p className="text-white/60 max-w-xl mx-auto mb-10 text-lg">
                Talk to Marcus before the market, the launch, or the negotiation gets noisy.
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
