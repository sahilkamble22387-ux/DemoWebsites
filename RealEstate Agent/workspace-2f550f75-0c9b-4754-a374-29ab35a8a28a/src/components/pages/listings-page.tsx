'use client';

import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Search, Bed, Bath, Square, MapPin, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { properties, filterCategories } from '@/lib/data';

export function ListingsPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProperties = properties.filter((property) => {
    const matchesFilter = activeFilter === 'All' || property.category === activeFilter;
    const matchesSearch =
      searchQuery === '' ||
      property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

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
              ACTIVE PORTFOLIO
            </Badge>
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#1B1B1B] mb-4">
              Properties Represented by Marcus
            </h1>
            <p className="text-[#7D8471] max-w-xl text-lg">
              Every listing is personally managed, commercially pressure-tested, and presented with clear next steps.
            </p>
          </motion.div>

          {/* Search & Filters */}
          <motion.div
            className="mt-8 flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#7D8471]" />
              <Input
                type="text"
                placeholder="Search by name, city, or address..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 rounded-none border-[#E8E4DF] bg-[#FAF8F5] h-11"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {filterCategories.map((category) => (
                <Button
                  key={category}
                  variant={activeFilter === category ? 'default' : 'outline'}
                  onClick={() => setActiveFilter(category)}
                  className={`rounded-none text-sm tracking-wide ${
                    activeFilter === category
                      ? 'bg-[#1B1B1B] text-white hover:bg-[#1B1B1B]/90'
                      : 'border-[#E8E4DF] text-[#1B1B1B] hover:border-[#1B1B1B] hover:text-[#1B1B1B]'
                  }`}
                >
                  {category}
                </Button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Listings Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 text-sm text-[#7D8471]">
            Showing {filteredProperties.length} {filteredProperties.length === 1 ? 'property' : 'properties'}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter + searchQuery}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {filteredProperties.map((property, index) => (
                <motion.div
                  key={property.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -6 }}
                >
                  <Card className="overflow-hidden border-[#E8E4DF] rounded-none hover:shadow-xl transition-shadow duration-300">
                    <div className="relative h-64 overflow-hidden group">
                      <Image
                        src={property.image}
                        alt={property.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-[#C8A96E] text-white rounded-none text-xs tracking-wider">
                          {property.category}
                        </Badge>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Button className="w-full bg-white text-[#1B1B1B] hover:bg-white/90 rounded-none text-sm">
                          View Details
                        </Button>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <p className="font-serif text-2xl text-[#C8A96E] mb-2">
                        {property.price}
                      </p>
                      <h3 className="font-semibold text-[#1B1B1B] text-lg mb-1">
                        {property.title}
                      </h3>
                      <div className="flex items-center gap-1 text-[#7D8471] text-sm mb-4">
                        <MapPin className="size-3.5" />
                        <span>{property.address}, {property.city}</span>
                      </div>
                      <div className="flex items-center gap-4 text-[#7D8471] text-sm pt-4 border-t border-[#E8E4DF]">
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
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredProperties.length === 0 && (
            <motion.div
              className="text-center py-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <p className="text-[#7D8471] text-lg">No properties found matching your criteria.</p>
              <Button
                variant="outline"
                onClick={() => { setActiveFilter('All'); setSearchQuery(''); }}
                className="mt-4 rounded-none border-[#1B1B1B] text-[#1B1B1B]"
              >
                Clear Filters
              </Button>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
