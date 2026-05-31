'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { contactInfo } from '@/lib/data';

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

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    propertyType: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '', propertyType: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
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
              REACH MARCUS DIRECTLY
            </Badge>
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#1B1B1B] mb-4">
              Let&apos;s Talk Property
            </h1>
            <p className="text-[#7D8471] max-w-xl text-lg">
              No pressure. No jargon. Just honest advice about buying, selling, renting, or investing in Dubai.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Contact Form */}
            <SectionReveal className="lg:col-span-3">
              <Card className="border-[#E8E4DF] rounded-none">
                <CardContent className="p-8 md:p-10">
                  <h2 className="font-serif text-2xl text-[#1B1B1B] mb-2">Send an Enquiry</h2>
                  <p className="text-[#7D8471] text-sm mb-8">
                    Share what you are trying to do and Marcus will respond directly.
                  </p>

                  {submitted ? (
                    <motion.div
                      className="flex flex-col items-center justify-center py-16 text-center"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4 }}
                    >
                      <div className="w-16 h-16 rounded-full bg-[#C8A96E]/10 flex items-center justify-center mb-4">
                        <CheckCircle className="size-8 text-[#C8A96E]" />
                      </div>
                      <h3 className="font-serif text-xl text-[#1B1B1B] mb-2">Message Sent!</h3>
                      <p className="text-[#7D8471] text-sm">
                        Thank you for reaching out. Marcus will be in touch soon.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="name" className="text-sm text-[#1B1B1B] font-medium">
                            Full Name
                          </Label>
                          <Input
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Your name"
                            required
                            className="rounded-none border-[#E8E4DF] h-11"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email" className="text-sm text-[#1B1B1B] font-medium">
                            Email Address
                          </Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="your@email.com"
                            required
                            className="rounded-none border-[#E8E4DF] h-11"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="phone" className="text-sm text-[#1B1B1B] font-medium">
                            Phone Number
                          </Label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+971 50 ..."
                            className="rounded-none border-[#E8E4DF] h-11"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="propertyType" className="text-sm text-[#1B1B1B] font-medium">
                            Property Type
                          </Label>
                          <select
                            id="propertyType"
                            name="propertyType"
                            value={formData.propertyType}
                            onChange={handleChange}
                            className="flex h-11 w-full rounded-none border border-[#E8E4DF] bg-transparent px-3 py-1 text-sm text-[#1B1B1B] shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-[#C8A96E] focus-visible:ring-[#C8A96E]/50 focus-visible:ring-[3px]"
                          >
                            <option value="">Select type...</option>
                            <option value="house">Villa</option>
                            <option value="apartment">Apartment</option>
                            <option value="penthouse">Penthouse</option>
                            <option value="waterfront">Waterfront</option>
                            <option value="investment">Off-Plan / Investment</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message" className="text-sm text-[#1B1B1B] font-medium">
                          Message
                        </Label>
                        <Textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell Marcus what you're looking for..."
                          rows={5}
                          required
                          className="rounded-none border-[#E8E4DF] resize-none"
                        />
                      </div>

                      <Button
                        type="submit"
                        className="bg-[#C8A96E] text-white hover:bg-[#B8955A] rounded-none px-8 py-6 text-base tracking-wide w-full sm:w-auto"
                        size="lg"
                      >
                        <Send className="mr-2 size-4" />
                        Send to Marcus
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </SectionReveal>

            {/* Contact Info Sidebar */}
            <SectionReveal className="lg:col-span-2" delay={0.2}>
              <div className="space-y-6">
                {/* Contact Details */}
                <Card className="border-[#E8E4DF] rounded-none">
                  <CardContent className="p-6 md:p-8">
                    <h3 className="font-serif text-xl text-[#1B1B1B] mb-6">Direct Contact</h3>
                    <div className="space-y-5">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#C8A96E]/10 flex items-center justify-center shrink-0">
                          <MapPin className="size-4 text-[#C8A96E]" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[#1B1B1B]">Office Address</p>
                          <p className="text-sm text-[#7D8471]">{contactInfo.address}<br />{contactInfo.city}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#C8A96E]/10 flex items-center justify-center shrink-0">
                          <Phone className="size-4 text-[#C8A96E]" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[#1B1B1B]">Phone</p>
                          <p className="text-sm text-[#7D8471]">{contactInfo.phone}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#C8A96E]/10 flex items-center justify-center shrink-0">
                          <Mail className="size-4 text-[#C8A96E]" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[#1B1B1B]">Email</p>
                          <p className="text-sm text-[#7D8471]">{contactInfo.email}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#C8A96E]/10 flex items-center justify-center shrink-0">
                          <Clock className="size-4 text-[#C8A96E]" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[#1B1B1B]">Office Hours</p>
                          <p className="text-sm text-[#7D8471]">{contactInfo.hours}<br />{contactInfo.hoursSunday}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Map Placeholder */}
                <Card className="border-[#E8E4DF] rounded-none overflow-hidden">
                  <div className="relative h-64 bg-[#E8E4DF] flex items-center justify-center">
                    <div className="absolute inset-0 opacity-30">
                      <div className="w-full h-full" style={{
                        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 20px, #D5D0CB 20px, #D5D0CB 21px), repeating-linear-gradient(90deg, transparent, transparent 20px, #D5D0CB 20px, #D5D0CB 21px)',
                      }} />
                    </div>
                    <div className="relative text-center">
                      <MapPin className="size-8 text-[#C8A96E] mx-auto mb-2" />
                      <p className="text-[#1B1B1B] font-serif text-lg">Business Bay, Dubai</p>
                      <p className="text-[#7D8471] text-xs">Sheikh Zayed Road</p>
                    </div>
                  </div>
                </Card>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
