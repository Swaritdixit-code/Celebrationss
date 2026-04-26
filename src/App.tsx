/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import { 
  Menu, X, MapPin, Calendar, Clock, Star, Users, Home, 
  Car, Zap, Utensils, Music, Phone, Mail, Instagram, 
  Facebook, Linkedin, ChevronRight, Check, Heart, Award, 
  Camera, Coffee, Power, ShieldCheck, Sparkles, MessageSquare,
  ArrowRight, ArrowUpRight
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Helper for Tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Data ---
const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Services', href: '#services' },
  { name: 'Amenities', href: '#amenities' },
  { name: 'FAQs', href: '#faq' },
  { name: 'Contact', href: '#contact' },
];

const AMENITIES = [
  { icon: Home, label: '8 Luxury Rooms', detail: 'AC & Non-AC available' },
  { icon: ShieldCheck, label: 'Bridal Room', detail: 'Private and spacious' },
  { icon: Maximize, label: '10000 Sq Ft', detail: 'Vast space for events' },
  { icon: Car, label: '60+ Parking', detail: 'Valet services available' },
  { icon: Power, label: 'Power Backup', detail: 'Uninterrupted celebrations' },
  { icon: Utensils, label: 'Cuisine', detail: 'Both Veg & Non-Veg' },
];

function Maximize(props: any) {
  return (
    <svg 
      {...props}
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="m15 3 6 6" /><path d="m9 21-6-6" /><path d="M21 3v5h-5" /><path d="M3 21v-5h5" />
    </svg>
  );
}

const GALLERY = [
  { title: 'Exterior & Lawns', img: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800', category: 'Lawn' },
  { title: 'Grand Banquet Hall', img: 'https://images.unsplash.com/photo-1544161442-e3dbfc7ca8bc?auto=format&fit=crop&q=80&w=800', category: 'Hall' },
  { title: 'Exquisite Decor', img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800', category: 'Decor' },
  { title: 'Stage Setup', img: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=800', category: 'Stage' },
  { title: 'Night Celebrations', img: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=800', category: 'Lawn' },
  { title: 'Gourmet Service', img: 'https://images.unsplash.com/photo-1551218808-94e220e031ca?auto=format&fit=crop&q=80&w=800', category: 'Food' },
];

const FAQS = [
  { q: "Is outside decoration allowed?", a: "Outside decorators are generally not allowed to maintain the quality and safety standards of the venue, but we work with the best in the business to fulfill your vision." },
  { q: "What is your cancellation policy?", a: "The booking amount (50%) is non-refundable upon cancellation to secure the dates and cater to administrative blocks." },
  { q: "Do you allow outside DJ/Food?", a: "Yes, we are flexible! Outside DJs and outside catering services are allowed at our venue." },
  { q: "What is the parking capacity?", a: "We have dedicated parking space for up to 60+ vehicles with valet assistance available." },
];

// --- Components ---

const SectionHeading = ({ children, title, subtitle }: { children?: React.ReactNode, title: string, subtitle?: string }) => (
  <div className="mb-12 space-y-4">
    {subtitle && (
      <motion.span 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-xs uppercase tracking-[0.4em] font-medium gold-gradient"
      >
        {subtitle}
      </motion.span>
    )}
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl md:text-6xl font-serif text-white leading-tight"
    >
      {title}
    </motion.h2>
    {children}
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-500",
      scrolled ? "py-4 glass border-b border-white/5 shadow-2xl" : "py-8 bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.a 
          href="#" 
          className="text-2xl md:text-3xl font-serif font-bold tracking-tight text-white flex items-center gap-2 group"
          whileHover={{ scale: 1.05 }}
        >
          <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center border border-gold/30 group-hover:bg-gold/40 transition-colors">
            <Sparkles className="w-5 h-5 text-gold" />
          </div>
          <span className="hidden sm:inline">Celebrations</span>
        </motion.a>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <motion.a
              key={link.name}
              href={link.href}
              className="text-sm uppercase tracking-widest text-white/70 hover:text-white transition-colors relative group"
              whileHover={{ y: -2 }}
            >
              {link.name}
              <span className="absolute -bottom-2 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
            </motion.a>
          ))}
          <motion.a
            href="#booking"
            className="px-6 py-2 bg-white text-black text-sm font-bold rounded-full hover:bg-gold transition-all duration-300 hover:text-white"
            whileTap={{ scale: 0.95 }}
          >
            Book Now
          </motion.a>
        </div>

        <button 
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full glass p-8 md:hidden shadow-2xl space-y-6"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block text-xl font-serif text-white/80 hover:text-gold"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#booking"
              className="block w-full text-center py-4 bg-white text-black font-bold rounded-xl"
              onClick={() => setIsOpen(false)}
            >
              Book Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <header className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with Parallax */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1546190255-451a91afc548?auto=format&fit=crop&q=80&w=1920" 
          alt="Luxury Venue" 
          className="w-full h-full object-cover brightness-[0.4] scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/90" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ opacity }}
        >
          <span className="inline-block text-xs uppercase tracking-[0.6em] text-gold-light mb-6 font-semibold bg-white/5 px-4 py-2 rounded-full border border-white/10">
            Official Venue Website
          </span>
          <h1 className="text-6xl md:text-9xl font-serif text-white mb-8 tracking-tighter leading-none">
            Celebrations <br /> 
            <span className="italic gold-gradient">Convention Hall</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-white/60 mb-12 font-light leading-relaxed">
            Where your dreams find a dwelling. Experience the most exquisite weddings and events in Belgaum's premier luxury venue.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.a
              href="#booking"
              className="group relative px-10 py-5 bg-gold text-white font-bold rounded-full overflow-hidden transition-all hover:shadow-[0_0_40px_rgba(212,175,55,0.3)]"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 flex items-center gap-2">
                Plan Your Event <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 opacity-20" />
            </motion.a>
            <motion.a
              href="#gallery"
              className="px-10 py-5 border border-white/20 text-white font-bold rounded-full hover:bg-white/10 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Explore Gallery
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Floating Badge */}
      <motion.div 
        className="absolute bottom-12 right-12 hidden lg:flex items-center gap-4 glass p-4 rounded-2xl animate-float"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
      >
        <div className="flex -space-x-4">
          {[1,2,3].map(i => (
            <div key={i} className="w-10 h-10 rounded-full border-2 border-black overflow-hidden">
              <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="user" />
            </div>
          ))}
        </div>
        <div>
          <p className="text-white font-bold">100+ Events</p>
          <p className="text-white/40 text-xs">Successfully hosted</p>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }} 
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
      >
        <span className="text-[10px] uppercase tracking-widest font-bold">Scroll to explore</span>
        <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent" />
      </motion.div>
    </header>
  );
};

const About = () => (
  <section id="about" className="py-24 max-w-7xl mx-auto px-6">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative"
      >
        <div className="aspect-[4/5] rounded-[2rem] overflow-hidden gold-border p-2">
          <img 
            src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800" 
            alt="Venue Vibe" 
            className="w-full h-full object-cover rounded-[1.5rem]"
          />
        </div>
        <div className="absolute -bottom-10 -right-10 w-64 h-64 glass rounded-3xl p-8 flex flex-col justify-center gap-4 shadow-2xl hidden md:flex">
          <Award className="w-12 h-12 text-gold" />
          <h3 className="text-2xl font-serif leading-tight">Best in Budget Excellence</h3>
          <p className="text-white/50 text-sm italic">"Very Professional & Good Service" - User Feedback</p>
        </div>
      </motion.div>

      <div className="space-y-8">
        <SectionHeading 
          title="Where Every Detail Told A Story" 
          subtitle="About the venue"
        />
        <p className="text-white/70 text-lg leading-relaxed font-light">
          A wedding venue is more than just a setting; it is a place where memories are made. 
          Our <span className="text-white font-medium">Celebrations Convention Hall and Lawns</span> located in Belgaum is known for its awe-inspiring construction and capacious car parking.
        </p>
        <p className="text-white/70 text-lg leading-relaxed font-light">
          A fully air-conditioned hall with a dedicated staff ensures you feel happy and delighted. 
          With 4 years of business and 100+ events done, we bring professional expertise to your special day.
        </p>
        
        <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
          <div>
            <span className="text-4xl font-serif text-gold block mb-2">4+</span>
            <span className="text-white/40 uppercase text-xs tracking-widest font-bold">Years in Business</span>
          </div>
          <div>
            <span className="text-4xl font-serif text-gold block mb-2">100+</span>
            <span className="text-white/40 uppercase text-xs tracking-widest font-bold">Events Done</span>
          </div>
        </div>

        <motion.button 
          whileHover={{ x: 10 }}
          className="flex items-center gap-3 text-gold font-bold group"
        >
          Learn more about us <ArrowRight className="w-5 h-5 group-hover:text-white transition-colors" />
        </motion.button>
      </div>
    </div>
  </section>
);

const Amenities = () => (
  <section id="amenities" className="py-24 bg-white/5 relative overflow-hidden">
    {/* Abstract Background ornaments */}
    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
    <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gold/5 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2" />

    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <SectionHeading 
        title="Unparalleled Facilities" 
        subtitle="Exclusive Amenities"
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {AMENITIES.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="group p-8 glass rounded-3xl hover:bg-white/10 transition-all duration-500 hover:-translate-y-2 border border-white/5"
          >
            <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
              <item.icon className="w-7 h-7 text-gold" />
            </div>
            <h3 className="text-2xl font-serif mb-2 text-white">{item.label}</h3>
            <p className="text-white/50">{item.detail}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const GallerySection = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Lawn', 'Hall', 'Decor', 'Stage', 'Food'];

  const filteredItems = filter === 'All' ? GALLERY : GALLERY.filter(item => item.category === filter);

  return (
    <section id="gallery" className="py-24 max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
        <SectionHeading 
          title="Captured Moments" 
          subtitle="Our Portfolio"
        />
        <div className="flex flex-wrap gap-4 glass p-1 rounded-full border border-white/5">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                "px-6 py-2 rounded-full text-xs uppercase tracking-widest font-bold transition-all",
                filter === cat ? "bg-white text-black" : "text-white/60 hover:text-white"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, idx) => (
            <motion.div
              layout
              key={item.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer"
            >
              <img 
                src={item.img} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <p className="text-gold text-xs uppercase tracking-widest mb-2">{item.category}</p>
                <h3 className="text-2xl font-serif text-white">{item.title}</h3>
                <div className="mt-4 flex animate-float opacity-0 group-hover:opacity-100 transition-opacity">
                   <ArrowUpRight className="text-white w-6 h-6 border border-white/20 rounded-full p-1" />
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <div className="mt-16 text-center">
         <motion.button 
          whileHover={{ scale: 1.05 }}
          className="px-12 py-4 glass text-white font-bold rounded-full hover:bg-white/10"
         >
           View Extra Albums (5+)
         </motion.button>
      </div>
    </section>
  );
};

const BookingSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', date: '', guests: '', eventType: 'Wedding' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
      setFormData({ name: '', email: '', date: '', guests: '', eventType: 'Wedding' });
    }, 1000);
  };

  return (
    <section id="booking" className="py-24 max-w-7xl mx-auto px-6 scroll-mt-24">
      <div className="glass rounded-[3rem] p-8 md:p-16 border border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8">
          <Calendar className="w-24 h-24 text-white/5" />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <SectionHeading 
              title="Start Your Journey With Us" 
              subtitle="Reservations"
            />
            <p className="text-white/60 text-lg leading-relaxed font-light">
              We offer personalized consultations to bring your vision to life. Select a tentative date and our event specialists will reach out within 24 hours.
            </p>
            
            <div className="space-y-6">
              {[
                { icon: ShieldCheck, label: "50% Payment on booking" },
                { icon: Clock, label: "50% Payment on event date" },
                { icon: X, label: "Cancellation is Non-refundable" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 text-white/80">
                  <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-gold" />
                  </div>
                  <span className="font-medium">{item.label}</span>
                </div>
              ))}
            </div>

            <div className="p-8 bg-gold/10 rounded-3xl border border-gold/20">
              <h4 className="text-xl font-serif text-gold mb-2">Need immediate assistance?</h4>
              <p className="text-white/60 mb-4 block">Our dedicated concierge is available 9 AM - 9 PM.</p>
              <a href="tel:+91000000000" className="text-2xl font-bold text-white flex items-center gap-2 hover:text-gold transition-colors">
                <Phone className="w-6 h-6" /> +91 98765 43210
              </a>
            </div>
          </div>

          <div className="relative">
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full min-h-[500px] flex flex-col items-center justify-center text-center space-y-6 glass rounded-4xl p-12"
              >
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center border border-green-500/30">
                  <Check className="w-10 h-10 text-green-500" />
                </div>
                <h3 className="text-3xl font-serif">Inquiry Submitted</h3>
                <p className="text-white/50">Thank you for choosing Celebrations. Our team will contact you shortly to schedule your site visit.</p>
                <button 
                   onClick={() => setSubmitted(false)}
                   className="text-gold font-bold hover:underline"
                >
                  Make another inquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 glass bg-white/[0.02] p-8 md:p-12 rounded-4xl border border-white/10">
                <div className="space-y-4">
                  <label className="text-xs uppercase tracking-widest font-bold text-white/40 block">Full Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold/50 transition-all text-white"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <label className="text-xs uppercase tracking-widest font-bold text-white/40 block">Email Address</label>
                    <input 
                      required
                      type="email" 
                      placeholder="john@example.com"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold/50 transition-all"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-xs uppercase tracking-widest font-bold text-white/40 block">Event Date</label>
                    <input 
                      required
                      type="date" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold/50 transition-all [color-scheme:dark]"
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-4">
                    <label className="text-xs uppercase tracking-widest font-bold text-white/40 block">Guest Count</label>
                    <input 
                      type="number" 
                      placeholder="e.g. 500"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold/50 transition-all"
                      value={formData.guests}
                      onChange={(e) => setFormData({...formData, guests: e.target.value})}
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-xs uppercase tracking-widest font-bold text-white/40 block">Event Type</label>
                    <select 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold/50 transition-all"
                      value={formData.eventType}
                      onChange={(e) => setFormData({...formData, eventType: e.target.value})}
                    >
                      <option value="Wedding">Wedding</option>
                      <option value="Convention">Convention</option>
                      <option value="Engagement">Engagement</option>
                      <option value="Birthday">Birthday</option>
                    </select>
                  </div>
                </div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-5 bg-gold text-white font-bold rounded-2xl shadow-xl shadow-gold/10 hover:shadow-gold/20 hover:bg-gold-dark transition-all"
                >
                  Send Inquiry
                </motion.button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 max-w-3xl mx-auto px-6">
      <SectionHeading 
        title="Your Questions, Answered" 
        subtitle="FAQs"
      />
      <div className="space-y-4">
        {FAQS.map((faq, idx) => (
          <div key={idx} className="glass rounded-2xl overflow-hidden border border-white/5">
            <button 
              onClick={() => setActiveIndex(activeIndex === idx ? null : idx)}
              className="w-full px-8 py-6 text-left flex justify-between items-center transition-colors hover:bg-white/5"
            >
              <span className="text-lg font-serif text-white">{faq.q}</span>
              <ChevronRight className={cn(
                "w-5 h-5 text-gold transition-transform duration-300",
                activeIndex === idx ? "rotate-90" : ""
              )} />
            </button>
            <AnimatePresence>
              {activeIndex === idx && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-8 pb-6 text-white/50 leading-relaxed"
                >
                  {faq.a}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
};

const ContactSection = () => (
  <section id="contact" className="py-24 max-w-7xl mx-auto px-6">
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
      <div className="lg:col-span-1 space-y-8">
        <SectionHeading 
          title="Connect with Us" 
          subtitle="Location & Contact"
        />
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center shrink-0">
               <MapPin className="text-gold w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold mb-1">Our Venue</h4>
              <p className="text-white/50">Celebrations Convention Hall, Belgaum, Karnataka, India</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center shrink-0">
               <Mail className="text-gold w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold mb-1">Email Us</h4>
              <p className="text-white/50">info@celebrationsbelgaum.com</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center shrink-0">
               <Instagram className="text-gold w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold mb-1">Social</h4>
              <p className="text-white/50">@celebrations_belgaum</p>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-2 glass rounded-4xl overflow-hidden border border-white/5 h-[500px]">
         <iframe 
          title="Location Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d122849.6918884947!2d74.444747!3d15.849666!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbf669f50950373%3A0x673d317091722e0e!2sBelagavi%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-black/80 pt-24 pb-12 border-t border-white/5">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-2xl font-serif text-white">
            <Sparkles className="text-gold w-6 h-6" />
            Celebrations
          </div>
          <p className="text-white/40 text-sm leading-relaxed">
            Belgaum's most prestigious convention hall and lawns. We turn your celebrations into timeless memories with excellence in hospitality.
          </p>
          <div className="flex gap-4">
            {[Instagram, Facebook, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-gold transition-colors group">
                <Icon className="w-5 h-5 text-white/50 group-hover:text-white" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-8 uppercase text-xs tracking-widest">Quick Links</h4>
          <ul className="space-y-4 text-white/50 text-sm">
            {NAV_LINKS.map(link => (
              <li key={link.name}>
                <a href={link.href} className="hover:text-gold transition-colors">{link.name}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-8 uppercase text-xs tracking-widest">Explore</h4>
          <ul className="space-y-4 text-white/50 text-sm">
            <li><a href="#" className="hover:text-gold transition-colors">Wedding Packages</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Corporate Events</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Guest Rooms</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Catering Menu</a></li>
          </ul>
        </div>

        <div>
           <h4 className="text-white font-bold mb-8 uppercase text-xs tracking-widest">Newsletter</h4>
           <p className="text-white/40 text-sm mb-6">Stay updated with our latest offers and event themes.</p>
           <div className="flex gap-2">
             <input type="email" placeholder="Email" className="bg-white/5 px-4 py-2 rounded-lg text-sm border border-white/10 w-full focus:outline-none focus:border-gold" />
             <button className="bg-white text-black p-2 rounded-lg hover:bg-gold transition-colors"><ChevronRight /></button>
           </div>
        </div>
      </div>

      <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-white/30 text-xs">
        <p>© 2026 Celebrations Convention Hall and Lawns. All Rights Reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Sitemap</a>
        </div>
      </div>
    </div>
  </footer>
);

const CustomCursor = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('a') || target.closest('button')) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseover', handleOver);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseover', handleOver);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[9999] mix-blend-difference hidden lg:block"
      animate={{ 
        x: pos.x - 16, 
        y: pos.y - 16,
        scale: hovered ? 2.5 : 1
      }}
      transition={{ type: "spring", damping: 30, stiffness: 400, mass: 0.5 }}
    >
      <div className="w-full h-full bg-white rounded-full opacity-80 shadow-[0_0_20px_rgba(255,255,255,0.5)]" />
    </motion.div>
  );
};

export default function App() {
  return (
    <div className="bg-black min-h-screen selection:bg-gold selection:text-white">
      <CustomCursor />
      <Navbar />
      <Hero />
      <div className="relative z-10 bg-black">
        <About />
        <Amenities />
        <GallerySection />
        <BookingSection />
        <FAQSection />
        <ContactSection />
        <Footer />
      </div>
      
      {/* Scroll to Top Button */}
      <motion.button
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 left-8 w-12 h-12 glass rounded-full z-40 flex items-center justify-center hover:bg-gold transition-colors text-white"
      >
        <ArrowUpRight className="-rotate-45" />
      </motion.button>
    </div>
  );
}
