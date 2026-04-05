import { Mail, Phone, MapPin, Download, Briefcase } from 'lucide-react';
import profileImage from 'figma:asset/03b22030bdf5f642f3c931d3e47ab022837cb4d3.png';
import { useState, useEffect } from 'react';

export function PortfolioHero() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'works', 'contact'];
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Call once on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div id="home" className="min-h-screen relative overflow-hidden" style={{ fontFamily: 'Poppins, sans-serif' }}>
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0a0a1a] to-[#0f1729]">
        {/* Ambient glow effects */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-8 max-w-7xl">
        {/* Main two-column layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 min-h-[calc(100vh-200px)] items-center pt-8">
          
          {/* LEFT COLUMN */}
          <div className="space-y-8">
            {/* Labels */}
            <div className="flex items-center gap-4 flex-wrap">
              <span className="px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-xs tracking-[0.2em] text-white/80">
                PORTFOLIO
              </span>
              <span className="px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-xs tracking-[0.2em] text-white/80">
                UI & GRAPHIC DESIGNER
              </span>
            </div>

            {/* Large heading */}
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black text-white uppercase tracking-tight leading-[0.9]">
              ALIF<br />FAUZAN
            </h1>

            {/* Description */}
            <p className="text-white/60 text-base sm:text-lg leading-relaxed max-w-xl">
              Crafting visual experiences that speak before words do — through intentional design, bold aesthetics, and pixel-perfect craft.
            </p>

            {/* Contact cards */}
            <div className="space-y-3">
              <div className="group flex items-center gap-4 px-5 py-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-yellow-500/30 transition-all duration-300">
                <div className="p-2.5 rounded-lg bg-yellow-500/10 text-yellow-400 group-hover:bg-yellow-500/20 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-white/50">Email</p>
                  <p className="text-white/90">maliffauzanr343@gmail.com</p>
                </div>
              </div>

              <div className="group flex items-center gap-4 px-5 py-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-yellow-500/30 transition-all duration-300">
                <div className="p-2.5 rounded-lg bg-yellow-500/10 text-yellow-400 group-hover:bg-yellow-500/20 transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-white/50">Phone</p>
                  <p className="text-white/90">+62 856-5944-8047</p>
                </div>
              </div>

              <div className="group flex items-center gap-4 px-5 py-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-yellow-500/30 transition-all duration-300">
                <div className="p-2.5 rounded-lg bg-yellow-500/10 text-yellow-400 group-hover:bg-yellow-500/20 transition-colors">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-white/50">Location</p>
                  <p className="text-white/90">Sukabumi Regency, Indonesia</p>
                </div>
              </div>
            </div>

            {/* Download CV button */}
            <button className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-semibold tracking-wide overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(234,179,8,0.5)]">
              <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative flex items-center gap-2 justify-center">
                <Download className="w-5 h-5" />
                DOWNLOAD CV
              </span>
            </button>
          </div>

          {/* RIGHT COLUMN */}
          <div className="relative flex flex-col items-center justify-center space-y-6">
            {/* Profile image container */}
            <div className="relative w-full max-w-md aspect-[3/4] rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 overflow-hidden group">
              {/* Glowing border effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-yellow-500/20 via-transparent to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Content */}
              <div className="relative h-full flex items-center justify-center overflow-hidden rounded-3xl">
                <img src={profileImage} alt="Alif Fauzan" className="w-full h-full object-cover object-center" />
              </div>

              {/* Floating badges */}
              <div className="absolute top-6 left-6 px-5 py-3 rounded-full bg-gradient-to-r from-green-500/40 to-emerald-500/40 backdrop-blur-xl border-2 border-green-400/60 text-white text-sm font-semibold shadow-2xl flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-green-300 animate-pulse shadow-[0_0_8px_rgba(134,239,172,0.8)]" />
                Available
              </div>
            </div>

            {/* Designer label */}
            
          </div>
        </div>

        {/* BOTTOM FLOATING NAVBAR */}
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
          <nav className="flex items-center gap-1 px-3 py-3 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">
            {/* Home */}
            <button 
              onClick={() => scrollToSection('home')}
              className={`relative px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeSection === 'home' 
                  ? 'bg-white/10 text-white' 
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              Home
              {activeSection === 'home' && (
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-3/5 h-0.5 bg-white rounded-full" />
              )}
            </button>
            
            {/* About */}
            <button 
              onClick={() => scrollToSection('about')}
              className={`relative px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeSection === 'about' 
                  ? 'bg-white/10 text-white' 
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              About
              {activeSection === 'about' && (
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-3/5 h-0.5 bg-white rounded-full" />
              )}
            </button>
            
            {/* Works */}
            <button 
              onClick={() => scrollToSection('works')}
              className={`relative px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeSection === 'works' 
                  ? 'bg-white/10 text-white' 
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              Works
              {activeSection === 'works' && (
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-3/5 h-0.5 bg-white rounded-full" />
              )}
            </button>
            
            {/* Contact */}
            <button 
              onClick={() => scrollToSection('contact')}
              className={`relative px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeSection === 'contact' 
                  ? 'bg-white/10 text-white' 
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              Contact
              {activeSection === 'contact' && (
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-3/5 h-0.5 bg-white rounded-full" />
              )}
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
}