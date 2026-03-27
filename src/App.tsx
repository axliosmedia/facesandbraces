/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Star, 
  ChevronRight, 
  Menu, 
  X, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles, 
  Stethoscope, 
  Droplets,
  MessageCircle,
  ArrowRight,
  Instagram
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';

const SERVICES = [
  {
    title: "Dental Care",
    icon: <Stethoscope className="w-10 h-10" />,
    description: "Comprehensive oral health solutions using state-of-the-art technology for a painless experience.",
    items: ["Teeth Cleaning & Whitening", "Root Canal Treatment", "Braces & Alignment", "Dental Implants", "Crowns & Bridges", "Wisdom Tooth Extraction"]
  },
  {
    title: "Skin & Hair",
    icon: <Sparkles className="w-10 h-10" />,
    description: "Advanced aesthetic treatments to rejuvenate your skin and restore hair health.",
    items: ["Laser Hair Removal", "Acne & Pore Treatment", "Tattoo Removal", "Face Uplift Therapy", "Hair Fall Treatment", "Mole & Tag Removal"]
  },
  {
    title: "Blood Center",
    icon: <Droplets className="w-10 h-10" />,
    description: "Accurate and quick diagnostic services with the convenience of home collection.",
    items: ["Routine Blood Tests", "Specialized Investigations", "RT-PCR & Antigen Tests", "Home Collection Facility", "Rapid Reporting", "Hygienic Procedures"]
  }
];

const REVIEWS = [
  {
    name: "Yadugani Pramod",
    text: "From the moment I walked in, I was impressed by the clinic's cleanliness and professionalism. Dr. Soni took time to understand my concerns, explained every step, and delivered painless, precise treatment.",
    rating: 5,
    time: "2 months ago"
  },
  {
    name: "San Gamer",
    text: "I had a root canal with Dr. Soni — very professional, almost pain-free procedure, clear explanations and great aftercare.",
    rating: 5,
    time: "1 month ago"
  },
  {
    name: "Swizel D'Souza",
    text: "As someone with dental anxiety, I cannot thank Dr. Soni enough. She took the time to answer all my questions. The extraction was painless and the follow-up care was excellent.",
    rating: 5,
    time: "3 months ago"
  },
  {
    name: "Basan Gonal",
    text: "Dr. Soni went above and beyond — she provided an online consultation beforehand, advised the correct procedure, and made all necessary arrangements. Seamless, professional, and reassuring.",
    rating: 5,
    time: "4 months ago"
  },
  {
    name: "Meena D'Souza",
    text: "The buzzing instrument frightened me earlier but she was a real professional and very patient doing my root canal. Thank you Dr. Soni for a fantastic dental procedure.",
    rating: 5,
    time: "2 weeks ago"
  },
  {
    name: "Priyanka",
    text: "I got laser treatment at Faces & Braces and I'm really happy with the results. State-of-the-art equipment and the entire process was hassle-free.",
    rating: 5,
    time: "5 months ago"
  },
  {
    name: "Sanjay Wagle",
    text: "Neat, clean, comfortable and situated at an ideal location. I loved the 'Keep Your Worries & Footwear Outside' sign — true, I least worried once inside.",
    rating: 5,
    time: "6 months ago"
  },
  {
    name: "PRAKASH PAIKARAY",
    text: "Dr. Soni is one of the best dentists I have ever visited. Knowledgeable, professional, compassionate and patient. I truly felt like I was in good hands every step of the way.",
    rating: 5,
    time: "1 year ago"
  }
];

const USPs = [
  { title: "Comfort-First Care", icon: <ShieldCheck className="w-6 h-6" /> },
  { title: "7-Day Availability", icon: <Clock className="w-6 h-6" /> },
  { title: "Modern Equipment", icon: <Sparkles className="w-6 h-6" /> },
  { title: "All Ages Welcome", icon: <CheckCircle2 className="w-6 h-6" /> },
  { title: "Skin + Dental", icon: <Stethoscope className="w-6 h-6" /> },
  { title: "Patient-Centric Care", icon: <MessageCircle className="w-6 h-6" /> }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen selection:bg-brand-teal selection:text-white bg-brand-warm-white/20">
      {/* Background Pattern */}
      <div className="fixed inset-0 pointer-events-none -z-50 opacity-[0.03]" style={{ backgroundImage: `radial-gradient(#008080 0.5px, transparent 0.5px)`, backgroundSize: '24px 24px' }}></div>
      
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-header py-3' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <a href="#" className="flex items-center gap-2">
            <span className={`font-display text-2xl font-bold tracking-tight ${isScrolled ? 'text-brand-teal' : 'text-brand-teal'}`}>Faces & Braces</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {['Services', 'About', 'Reviews', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-sm font-medium hover:text-brand-teal transition-colors"
              >
                {item}
              </a>
            ))}
            <a 
              href="tel:+917875815059" 
              className="bg-brand-teal text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-opacity-90 transition-all shadow-md hover:shadow-lg flex items-center gap-2"
            >
              <Phone className="w-4 h-4" /> 078758 15059
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-brand-teal p-2 hover:bg-brand-teal/5 rounded-full transition-colors z-[100] relative" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="relative w-6 h-6">
              <motion.span
                animate={isMenuOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -8 }}
                className="absolute top-1/2 left-0 w-6 h-0.5 bg-current rounded-full -mt-[1px]"
              />
              <motion.span
                animate={isMenuOpen ? { opacity: 0, x: 10 } : { opacity: 1, x: 0 }}
                className="absolute top-1/2 left-0 w-6 h-0.5 bg-current rounded-full -mt-[1px]"
              />
              <motion.span
                animate={isMenuOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 8 }}
                className="absolute top-1/2 left-0 w-6 h-0.5 bg-current rounded-full -mt-[1px]"
              />
            </div>
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <>
              {/* Backdrop */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsMenuOpen(false)}
                className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 md:hidden"
              />
              
              {/* Drawer */}
              <motion.div 
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed top-0 right-0 bottom-0 w-[85%] max-w-sm bg-white z-[90] md:hidden shadow-[-20px_0_50px_rgba(0,0,0,0.1)]"
              >
                <div className="flex flex-col p-8 pt-24 gap-6 h-full">
                  {['Services', 'About', 'Reviews', 'Contact'].map((item, i) => (
                    <motion.a 
                      key={item} 
                      href={`#${item.toLowerCase()}`} 
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.1 }}
                      className="text-2xl font-bold text-slate-800 hover:text-brand-teal transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item}
                    </motion.a>
                  ))}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mt-auto"
                  >
                    <a 
                      href="tel:+917875815059" 
                      className="bg-brand-teal text-white px-6 py-4 rounded-2xl text-center font-bold text-lg flex items-center justify-center gap-3 shadow-lg"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <Phone className="w-5 h-5" /> 078758 15059
                    </a>
                  </motion.div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative min-h-[90vh] md:min-h-[85vh] flex items-center pt-28 pb-12 md:pt-32 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-brand-cream/40 via-brand-warm-white to-brand-warm-white"></div>
        
        {/* Creative Background Elements */}
        <div className="absolute top-20 -left-20 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-brand-ocean/5 rounded-full blur-[80px] md:blur-[100px] -z-10"></div>
        <div className="absolute bottom-0 right-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-brand-cream/10 rounded-full blur-[100px] md:blur-[120px] -z-10"></div>
        
        {/* Animated Shapes */}
        <motion.div 
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 right-[10%] w-12 h-12 border-2 border-brand-teal/20 rounded-2xl -z-10 hidden md:block"
        />
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 left-[5%] w-24 h-24 bg-brand-gold/10 rounded-full -z-10 hidden md:block"
        />

        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            <div className="w-full lg:w-1/2 text-left">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full border border-brand-teal/10 mb-6 shadow-sm"
              >
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-brand-gold text-brand-gold" />)}
                </div>
                <span className="text-[10px] md:text-xs font-bold text-brand-teal tracking-wider uppercase">Top Rated Clinic in Goa</span>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-slate-900 mb-4 md:mb-6 leading-[1.1] tracking-tight"
              >
                Where <span className="text-brand-teal italic relative inline-block">Smiles<span className="absolute -bottom-1 md:-bottom-2 left-0 w-full h-2 md:h-3 bg-brand-cream/60 -z-10 rounded-full"></span></span> Are Crafted
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-base md:text-xl text-slate-600 mb-8 max-w-2xl leading-relaxed font-light"
              >
                Experience premium dental and aesthetic care in the heart of Goa. 
                Dr. Soni Rajput combines advanced technology with a compassionate, human touch.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row items-start lg:items-start gap-4 mb-8"
              >
                <a href="tel:+917875815059" className="w-full sm:w-auto bg-brand-teal text-white px-20 py-3 rounded-full font-bold text-lg shadow-xl shadow-brand-teal/20 hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center justify-center gap-3 group whitespace-nowrap">
                  <Phone className="w-5 h-5 shrink-0" /> 078758 15059
                </a>
                <a href="#contact" className="w-full sm:w-auto bg-white/80 backdrop-blur text-brand-teal border border-brand-teal/20 px-20 py-3 rounded-full font-bold text-lg hover:bg-brand-teal/5 transition-all flex items-center justify-center whitespace-nowrap">
                  Book Appointment
                </a>
              </motion.div>

              {/* Trust Stats - Pill Style */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-wrap gap-3 justify-start lg:justify-start"
              >
                {[
                  { label: "Happy Patients", value: "250+" },
                  { label: "Google Rating", value: "5.0 ★" },
                  { label: "Open All Week", value: "7 Days" }
                ].map((stat, i) => (
                  <div key={i} className="bg-white/90 backdrop-blur border border-brand-teal/10 px-6 py-2.5 rounded-full flex items-center gap-3 shadow-sm hover:shadow-md transition-all">
                    <span className="text-base font-bold text-brand-teal">{stat.value}</span>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-slate-500">{stat.label}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="w-full lg:w-1/2 relative mt-4 lg:mt-0"
            >
              <div className="relative z-10 group">
                <div className="aspect-[3/2] md:aspect-[4/3] rounded-[2.5rem] md:rounded-[5rem] overflow-hidden shadow-2xl border-[6px] md:border-[16px] border-white transition-all duration-700 relative">
                  <img 
                    src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=1000&h=800" 
                    alt="Modern Dental Clinic" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-teal/5 group-hover:bg-transparent transition-colors duration-700"></div>
                </div>
                {/* Floating Badge */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 bg-white p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-xl z-20 border border-brand-teal/5"
                >
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-brand-teal/10 rounded-xl md:rounded-2xl flex items-center justify-center text-brand-teal">
                      <ShieldCheck className="w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <div>
                      <div className="text-xs md:text-sm font-bold text-slate-900">Safe & Hygienic</div>
                      <div className="text-[10px] md:text-xs text-slate-500">ISO Certified Standards</div>
                    </div>
                  </div>
                </motion.div>
              </div>
              
              {/* Creative Shapes */}
              <div className="absolute -top-6 -right-6 md:-top-10 md:-right-10 w-32 md:w-40 h-32 md:h-40 bg-brand-cream rounded-full -z-10 blur-2xl opacity-60"></div>
              <div className="absolute top-1/2 -translate-y-1/2 -right-6 md:-right-10 w-48 md:w-64 h-48 md:h-64 border-[1px] md:border-[2px] border-brand-teal/10 rounded-full -z-10"></div>
            </motion.div>
          </div>
        </div>
        
        {/* Decorative background pattern */}
        <div className="absolute -bottom-20 -right-20 w-96 h-96 border-[40px] border-brand-teal/5 rounded-full -z-10"></div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <motion.div {...fadeIn} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Specialized Services</h2>
            <div className="w-20 h-1.5 bg-brand-cream mx-auto rounded-full"></div>
            <p className="mt-6 text-slate-500 max-w-xl mx-auto">From routine checkups to advanced aesthetic transformations, we provide comprehensive care under one roof.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-12">
            {SERVICES.map((service, i) => (
              <motion.div 
                key={i}
                {...fadeIn}
                transition={{ delay: i * 0.1 }}
                className="service-card group !bg-brand-warm-white/50 !rounded-[3rem] border-none shadow-xl hover:shadow-2xl transition-all duration-500 p-12 flex flex-col items-center text-center"
              >
                <div className="w-24 h-24 bg-white rounded-3xl shadow-lg flex items-center justify-center text-brand-teal group-hover:bg-brand-teal group-hover:text-white transition-all duration-500 mb-8 rotate-3 group-hover:rotate-0">
                  {service.icon}
                </div>
                <h3 className="text-3xl font-bold mb-4 tracking-tight">{service.title}</h3>
                <p className="text-slate-500 mb-8 leading-relaxed font-light">{service.description}</p>
                <ul className="space-y-4 w-full">
                  {service.items.map((item, j) => (
                    <li key={j} className="flex items-center justify-center gap-3 text-sm text-slate-600 font-medium">
                      <div className="w-1.5 h-1.5 bg-brand-teal rounded-full"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Dr. Soni */}
      <section id="about" className="py-24 bg-brand-warm-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <motion.div 
              {...fadeIn}
              className="w-full md:w-1/2 relative"
            >
              <div className="relative group">
                <div className="aspect-[4/5] bg-brand-teal/10 rounded-[3rem] md:rounded-[5rem] overflow-hidden relative shadow-2xl border-[8px] md:border-[16px] border-white transition-all duration-700 z-10">
                  <img 
                    src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=1000&h=1250" 
                    alt="Faces & Braces Clinic" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 bg-gradient-to-t from-brand-teal/90 via-brand-teal/40 to-transparent">
                    <div className="bg-white/95 backdrop-blur p-6 md:p-8 rounded-[2rem] shadow-2xl border border-white/20">
                      <div className="text-brand-teal font-display font-bold text-xl md:text-2xl mb-1">Faces & Braces</div>
                      <div className="text-slate-500 text-xs md:text-sm font-bold tracking-widest uppercase">Goa's Premier Aesthetic Care</div>
                    </div>
                  </div>
                </div>
                {/* Creative floating elements */}
                <motion.div 
                  animate={{ rotate: [0, 10, 0] }}
                  transition={{ duration: 5, repeat: Infinity }}
                  className="absolute -top-12 -left-12 w-32 h-32 bg-brand-cream rounded-[3rem] -z-10 hidden md:block"
                ></motion.div>
                <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-brand-ocean/10 rounded-full -z-10 blur-3xl"></div>
              </div>
            </motion.div>
            
            <motion.div 
              {...fadeIn}
              transition={{ delay: 0.2 }}
              className="w-full md:w-1/2"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Meet Dr. Soni Rajput</h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                With a passion for creating beautiful smiles and healthy skin, Dr. Soni Rajput has established Faces & Braces as a sanctuary for patient-centric care in Goa.
              </p>
              <p className="text-slate-500 mb-8 leading-relaxed">
                Her approach is defined by compassion and clarity. She believes that every patient deserves to understand their treatment journey fully. Known for her "painless" techniques, she specializes in calming dental anxiety and delivering precise, aesthetic results that boost confidence.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-brand-teal">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <span className="font-semibold text-sm">Compassionate Care</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-brand-teal">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <span className="font-semibold text-sm">Expert Diagnostics</span>
                </div>
              </div>
              
              <blockquote className="border-l-4 border-brand-cream pl-6 py-2 italic text-slate-600 mb-8">
                "Keep your worries and footwear outside — once you're inside, your comfort is our only priority."
              </blockquote>
              
              <a href="#contact" className="inline-flex items-center gap-2 text-brand-teal font-bold hover:gap-4 transition-all">
                Book Appointment with Dr. Soni <ArrowRight className="w-5 h-5" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-brand-warm-white to-transparent"></div>
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <motion.div {...fadeIn} className="w-full lg:w-1/3">
              <h2 className="text-5xl font-bold mb-6 leading-tight">What Makes Us <span className="text-brand-teal">Different</span></h2>
              <p className="text-slate-500 mb-8 font-light text-lg">We don't just treat patients; we build relationships. Our commitment to excellence is reflected in every detail of our clinic.</p>
              <div className="w-24 h-2 bg-brand-cream rounded-full"></div>
            </motion.div>

            <div className="w-full lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
              {USPs.map((usp, i) => (
                <motion.div 
                  key={i}
                  {...fadeIn}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 bg-brand-warm-white rounded-[2.5rem] flex items-center gap-6 group hover:bg-brand-teal transition-all duration-500"
                >
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-brand-teal group-hover:scale-110 transition-transform shadow-sm">
                    {usp.icon}
                  </div>
                  <h4 className="font-bold text-xl text-slate-800 group-hover:text-white transition-colors">{usp.title}</h4>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
        {/* Decorative background pattern */}
        <div className="absolute -bottom-20 -right-20 w-96 h-96 border-[40px] border-brand-teal/5 rounded-full -z-10"></div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-32 bg-brand-teal relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 border-2 border-white rounded-full"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 border-4 border-white rounded-full"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <motion.div {...fadeIn} className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="text-white">
              <h2 className="text-5xl md:text-6xl font-bold mb-6">Patient Stories</h2>
              <div className="flex items-center gap-4 bg-white/10 backdrop-blur p-4 rounded-2xl border border-white/20">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-brand-gold text-brand-gold" />)}
                </div>
                <span className="font-bold text-xl">5.0 Rating on Google</span>
              </div>
            </div>
            <a href="https://www.google.com/search?q=Faces+%26+Braces+Goa+reviews" target="_blank" className="bg-white text-brand-teal px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-brand-cream transition-all shadow-xl">
              View all 250+ reviews <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>

          <div className="relative overflow-hidden -mx-6 px-6">
            <motion.div 
              animate={{
                x: [0, "-50%"]
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 100,
                  ease: "linear",
                },
              }}
              className="flex gap-8 w-max"
            >
              {[...REVIEWS, ...REVIEWS].map((review, i) => (
                <div 
                  key={i}
                  className="review-card flex flex-col justify-between !bg-white/95 !border-none !rounded-[3rem] !p-10 w-[350px] md:w-[500px] shadow-2xl shrink-0"
                >
                  <div>
                    <div className="flex justify-between items-start mb-8">
                      <div className="flex gap-1">
                        {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-5 h-5 fill-brand-gold text-brand-gold" />)}
                      </div>
                      <span className="text-xs uppercase tracking-widest font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-full">{review.time}</span>
                    </div>
                    <p className="text-slate-700 italic text-xl leading-relaxed mb-10 font-light whitespace-normal">"{review.text}"</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-brand-teal text-white rounded-2xl flex items-center justify-center font-bold text-lg shadow-lg">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <span className="font-bold text-lg text-slate-900 block">{review.name}</span>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-brand-warm-white relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="bg-white rounded-[4rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row border border-slate-100">
            <div className="w-full lg:w-1/2 p-12 md:p-20 bg-brand-teal text-white relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <h2 className="text-5xl font-bold mb-10 leading-tight">Visit Our <span className="text-brand-gold">Goa Clinic</span></h2>
              <div className="space-y-10">
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                    <MapPin className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl mb-2">Location</h4>
                    <a 
                      href="https://maps.app.goo.gl/NXj7PQKVjcMLuNF59" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-white/80 leading-relaxed text-lg hover:text-white transition-colors underline underline-offset-4 decoration-white/20 hover:decoration-white/50"
                    >
                      Shop No. 3, Dreamz Plaza, Jairam Nagar, Alto, Dabolim, Vasco Da Gama, Goa – 403711
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                    <Phone className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl mb-2">Call Us</h4>
                    <a 
                      href="tel:+917875815059" 
                      className="text-white/80 text-lg hover:text-white transition-colors"
                    >
                      078758 15059
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                    <Clock className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl mb-2">Hours</h4>
                    <p className="text-white/80 text-lg">Mon – Sun: 10:30 AM – 8:30 PM</p>
                    <p className="text-brand-gold text-sm font-bold mt-1 uppercase tracking-widest">Open all 7 days</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-1/2 h-[500px] lg:h-auto relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3848.336440268581!2d73.853811!3d15.385433!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbfc10000000001%3A0x57140410403711!2sFaces%20%26%20Braces!5e0!3m2!1sen!2sin!4v1711536600000!5m2!1sen!2sin" 
                className="w-full h-full border-0 transition-all duration-1000"
                allowFullScreen 
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Faces & Braces Location"
              ></iframe>
            </div>
          </div>
        </div>
        {/* Decorative background elements */}
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-brand-teal/5 rounded-full blur-3xl -translate-x-1/2"></div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-teal via-brand-gold to-brand-teal"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-2">
              <div className="text-3xl font-display font-bold mb-8 tracking-tighter">
                FACES <span className="text-brand-gold">&</span> BRACES
              </div>
              <p className="text-slate-400 max-w-md leading-relaxed text-lg font-light mb-10">
                Leading dental and aesthetic clinic in Goa, dedicated to crafting beautiful smiles and enhancing natural beauty with advanced technology and compassionate care.
              </p>
              <div className="flex gap-4">
                <a 
                  href="https://www.instagram.com/facesandbracesgoa/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center hover:bg-brand-teal transition-all group"
                  aria-label="Follow us on Instagram"
                >
                  <Instagram className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-xl mb-8 text-brand-gold">Quick Links</h4>
              <ul className="space-y-4">
                {['Home', 'Services', 'About', 'Reviews', 'Contact'].map((link) => (
                  <li key={link}>
                    <a href={`#${link.toLowerCase()}`} className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 group">
                      <div className="w-1.5 h-1.5 bg-brand-teal rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-xl mb-8 text-brand-gold">Contact</h4>
              <p className="text-slate-400 mb-4 leading-relaxed">Shop No. 3, Dreamz Plaza, Jairam Nagar, Alto, Dabolim, Goa</p>
              <p className="text-slate-400 mb-4">078758 15059</p>
            </div>
          </div>
          <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-slate-500 font-medium">
            <p>© {new Date().getFullYear()} Faces & Braces. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
