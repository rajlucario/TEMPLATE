import React, { useState, useEffect, useRef } from 'react';
import { 
  Moon, 
  Sun, 
  Menu, 
  X, 
  Instagram, 
  Youtube, 
  Facebook, 
  Twitter, 
  ArrowRight, 
  Play, 
  Globe, 
  BarChart, 
  Mail, 
  MapPin, 
  Phone,
  ExternalLink,
  Zap,
  CheckCircle,
  Sparkles
} from 'lucide-react';

// --- Utility: Reveal Animation ---
const RevealOnScroll = ({ children, className = "", delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => {
      if (ref.current) observer.disconnect();
    };
  }, [delay]);

  return (
    <div 
      ref={ref} 
      className={`transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1) transform ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'} ${className}`}
    >
      {children}
    </div>
  );
};

const App = () => {
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [scrolled, setScrolled] = useState(false);

  // --- Loading Timer ---
  useEffect(() => {
    // Reduced to 2500ms for better UX
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500); 
    return () => clearTimeout(timer);
  }, []);

  // --- Navbar Scroll Effect ---
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => setDarkMode(!darkMode);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const portfolioItems = [
    { id: 1, category: 'social', title: 'Neon Brand Campaign', type: 'Instagram Strategy', image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', icon: <Instagram /> },
    { id: 2, category: 'video', title: 'Tech Review Series', type: 'YouTube Production', image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', icon: <Youtube /> },
    { id: 3, category: 'web', title: 'EcoStore E-commerce', type: 'Web Development', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', icon: <Globe /> },
    { id: 4, category: 'social', title: 'Fitness App Launch', type: 'Influencer Marketing', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', icon: <Instagram /> },
    { id: 5, category: 'video', title: 'Corporate Documentary', type: 'Video Editing', image: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', icon: <Play /> },
    { id: 6, category: 'web', title: 'FinTech Dashboard', type: 'UI/UX Design', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', icon: <BarChart /> }
  ];

  const filteredPortfolio = activeTab === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeTab);

  if (loading) {
    return (
      <div className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center transition-colors duration-700 ${darkMode ? 'bg-black' : 'bg-white'}`}>
        {/* Background Blob to prevent pitch black screen */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-cyan-500/20 rounded-full blur-[100px] animate-pulse"></div>
        </div>

        <div className="relative w-full max-w-lg aspect-video flex items-center justify-center p-8 z-10">
          <video 
            autoPlay 
            muted 
            playsInline
            // Removed mix-blend-screen to ensure visibility even if blending fails
            className="w-full h-full object-contain pointer-events-none"
          >
            <source src="/logo-animation.mp4" type="video/mp4" />
            <source src="https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-blue-lines-997-large.mp4" type="video/mp4" />
          </video>
        </div>
        
        {/* Loading Text & Spinner */}
        <div className="relative z-10 flex flex-col items-center gap-4">
           <div className={`font-bold tracking-[0.3em] text-sm animate-pulse ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              LOADING EXPERIENCE
           </div>
           
           {/* Apple-style loading spinner */}
           <div className="relative w-8 h-8">
             {[...Array(8)].map((_, i) => (
               <div key={i} className={`absolute top-0 left-0 w-full h-full before:content-[''] before:block before:w-[2px] before:h-[6px] before:bg-current before:mx-auto before:rounded-full ${darkMode ? 'text-white' : 'text-slate-900'} opacity-30 animate-spin-fade`} style={{ transform: `rotate(${i * 45}deg)`, animationDelay: `${i * 0.1}s` }}></div>
             ))}
           </div>
        </div>
        
        <style>{`
          @keyframes spin-fade {
            0% { opacity: 1; }
            100% { opacity: 0.3; }
          }
          .animate-spin-fade {
            animation: spin-fade 0.8s linear infinite;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className={`min-h-screen font-['Poppins'] transition-colors duration-700 selection:bg-cyan-500 selection:text-white ${darkMode ? 'bg-black text-white' : 'bg-[#f5f5f7] text-slate-900'}`}>
      
      {/* --- Apple Liquid Background (New Gradient: Cyan -> Fuchsia -> Violet) --- */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
         {/* Blob 1 */}
         <div className={`absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full mix-blend-screen filter blur-[100px] opacity-40 animate-blob ${darkMode ? 'bg-cyan-600' : 'bg-cyan-300'}`}></div>
         {/* Blob 2 */}
         <div className={`absolute top-[20%] right-[-10%] w-[45vw] h-[45vw] rounded-full mix-blend-screen filter blur-[100px] opacity-40 animate-blob animation-delay-2000 ${darkMode ? 'bg-fuchsia-600' : 'bg-fuchsia-300'}`}></div>
         {/* Blob 3 */}
         <div className={`absolute bottom-[-10%] left-[20%] w-[55vw] h-[55vw] rounded-full mix-blend-screen filter blur-[100px] opacity-40 animate-blob animation-delay-4000 ${darkMode ? 'bg-violet-600' : 'bg-violet-300'}`}></div>
      </div>

      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .glass-panel {
          background: ${darkMode ? 'rgba(0, 0, 0, 0.15)' : 'rgba(255, 255, 255, 0.1)'};
          backdrop-filter: blur(20px) saturate(180%);
          -webkit-backdrop-filter: blur(20px) saturate(180%);
          border: 1px solid ${darkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.3)'};
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.1);
        }
        .glass-card {
           background: ${darkMode ? 'linear-gradient(145deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)' : 'linear-gradient(145deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.1) 100%)'};
           backdrop-filter: blur(24px) saturate(140%);
           -webkit-backdrop-filter: blur(24px) saturate(140%);
           border: 1px solid ${darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.4)'};
           box-shadow: 0 12px 40px -8px rgba(0,0,0,0.2);
        }
        .glass-button {
           background: ${darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.2)'};
           backdrop-filter: blur(12px);
           border: 1px solid ${darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.3)'};
           box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
           transition: all 0.3s ease;
        }
        .glass-button:hover {
           background: ${darkMode ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.4)'};
           box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
           transform: translateY(-2px);
        }
      `}</style>

      {/* --- Floating Navbar --- */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 pt-6 px-4`}>
        <div className={`max-w-5xl mx-auto rounded-[2rem] transition-all duration-300 ${scrolled ? 'glass-panel py-3 px-6 shadow-2xl' : 'py-4 px-4'}`}>
          <div className="flex items-center justify-between">
            
            {/* Logo (Left) */}
            <div className="flex items-center gap-3 cursor-pointer group" onClick={() => scrollToSection('home')}>
              <div className="relative w-10 h-10 rounded-xl overflow-hidden shadow-lg group-hover:scale-105 transition-transform duration-300">
                 <img 
                   src="/WhatsApp Image 2026-01-03 at 15.23.02.jpeg" 
                   alt="Agency Logo" 
                   className="w-full h-full object-cover"
                   onError={(e) => {
                     e.currentTarget.style.display = 'none';
                     e.currentTarget.parentElement.innerHTML = `<div class="w-full h-full bg-cyan-500 flex items-center justify-center text-white"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></svg></div>`;
                   }}
                 />
              </div>
              <span className="font-bold text-xl tracking-tight hidden sm:block">AGENCY<span className="text-cyan-500">X</span></span>
            </div>

            {/* Desktop Menu (Center) */}
            <div className="hidden md:flex items-center gap-1">
              {['Home', 'Services', 'Work', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${darkMode ? 'text-slate-300 hover:text-white hover:bg-white/10' : 'text-slate-600 hover:text-slate-900 hover:bg-black/5'}`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              <button 
                onClick={toggleTheme}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 glass-button ${darkMode ? 'text-yellow-400' : 'text-slate-600'}`}
              >
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              <button 
                onClick={() => scrollToSection('contact')}
                className="hidden md:flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-2.5 rounded-full font-semibold text-sm transition-all transform hover:scale-105 shadow-lg shadow-cyan-500/25"
              >
                Start Project
              </button>

               {/* Mobile Menu Toggle */}
               <div className="md:hidden">
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center glass-button ${darkMode ? 'text-white' : 'text-slate-900'}`}
                >
                  {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="mt-4 max-w-5xl mx-auto px-2">
            <div className={`rounded-2xl overflow-hidden glass-panel p-2 flex flex-col gap-1`}>
              {['Home', 'Services', 'Work', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`p-4 text-left rounded-xl font-medium transition-colors ${darkMode ? 'text-slate-200 hover:bg-white/10' : 'text-slate-800 hover:bg-black/5'}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* --- Hero Section --- */}
      <section id="home" className="relative pt-40 pb-20 lg:pt-52 lg:pb-32 px-4">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-7 text-center lg:text-left">
              <RevealOnScroll>
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-8 glass-button ${darkMode ? 'border-cyan-400/30 text-cyan-300' : 'border-cyan-600/20 text-cyan-600'}`}>
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                  </span>
                  <span className="text-xs font-bold tracking-wide uppercase">New: 2024 Trends Report</span>
                </div>
                
                <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-8 leading-[1.1]">
                  We Scale Brands <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-violet-400 drop-shadow-sm">
                    Liquid Digital
                  </span>
                </h1>
                
                <p className={`text-lg sm:text-xl mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  Experience the future of digital marketing. We craft immersive strategies and websites that feel as fluid as your brand.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <button onClick={() => scrollToSection('work')} className="group flex items-center justify-center gap-2 bg-white text-black px-8 py-4 rounded-full font-bold transition-all hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]">
                    View Our Work
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button onClick={() => scrollToSection('contact')} className={`flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold transition-all glass-button hover:bg-white/10 ${darkMode ? 'text-white' : 'text-black'}`}>
                    Free Audit
                  </button>
                </div>
              </RevealOnScroll>

              <RevealOnScroll delay={200}>
                <div className="mt-16 pt-8 border-t border-white/10">
                   <p className={`text-xs font-bold uppercase tracking-widest mb-6 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Trusted by innovators</p>
                   <div className="flex flex-wrap justify-center lg:justify-start gap-8 opacity-50 hover:opacity-100 transition-opacity duration-500 grayscale hover:grayscale-0">
                      <span className="text-xl font-black tracking-tighter">NETFLIX</span>
                      <span className="text-xl font-black tracking-tighter">SPOTIFY</span>
                      <span className="text-xl font-black tracking-tighter">NIKE</span>
                      <span className="text-xl font-black tracking-tighter">UBER</span>
                   </div>
                </div>
              </RevealOnScroll>
            </div>
            
            {/* Hero Image / Visual */}
            <div className="lg:col-span-5 mt-16 lg:mt-0 relative hidden md:block">
               <RevealOnScroll delay={400}>
                 <div className="relative rounded-[2rem] overflow-hidden glass-card p-2 group perspective-1000 rotate-y-12 hover:rotate-0 transition-all duration-700 ease-out">
                    <img 
                      src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                      alt="Dashboard" 
                      className="w-full h-auto rounded-3xl"
                    />
                    
                    {/* Floating Cards with Glass Effect */}
                    <div className="absolute -bottom-10 -left-10 p-5 rounded-3xl glass-panel animate-bounce" style={{ animationDuration: '4s' }}>
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-green-500/20 rounded-2xl text-green-500"><BarChart size={24} /></div>
                        <div>
                          <p className={`text-xs font-medium ${darkMode ? 'text-slate-300' : 'text-slate-500'}`}>Revenue</p>
                          <p className="text-xl font-bold">+124%</p>
                        </div>
                      </div>
                    </div>
                 </div>
               </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* --- Services Section --- */}
      <section id="services" className="py-24 px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold tracking-wide text-cyan-500 uppercase mb-3">Our Expertise</h2>
            <h3 className="text-4xl sm:text-5xl font-bold mb-4">Liquid Solutions</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
             {[
               { icon: <Globe />, title: 'Web Development', desc: 'Custom, high-performance websites built with React.' },
               { icon: <Instagram />, title: 'Social Media', desc: 'Strategic content creation and community management.' },
               { icon: <Play />, title: 'Video Production', desc: 'Cinematic video editing and motion graphics.' },
               { icon: <BarChart />, title: 'SEO & Ads', desc: 'Data-driven campaigns that put your brand in front.' },
               { icon: <Mail />, title: 'Email Marketing', desc: 'Automated flows that turn leads into loyal customers.' },
               { icon: <Zap />, title: 'Brand Identity', desc: 'Memorable logos and design systems that stand out.' }
             ].map((service, index) => (
               <RevealOnScroll key={index} delay={index * 100}>
                 <div className="glass-card p-8 rounded-[2rem] h-full hover:-translate-y-2 transition-transform duration-300 group">
                   <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 glass-button text-cyan-500 group-hover:bg-cyan-500 group-hover:text-white transition-all duration-300`}>
                     {React.cloneElement(service.icon, { size: 28 })}
                   </div>
                   <h4 className="text-xl font-bold mb-3">{service.title}</h4>
                   <p className={`${darkMode ? 'text-slate-400' : 'text-slate-600'} leading-relaxed`}>{service.desc}</p>
                 </div>
               </RevealOnScroll>
             ))}
          </div>
        </div>
      </section>

      {/* --- Portfolio Section --- */}
      <section id="work" className="py-24 px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-sm font-bold tracking-wide text-cyan-500 uppercase mb-2">Our Portfolio</h2>
              <h3 className="text-4xl sm:text-5xl font-bold">Featured Projects</h3>
            </div>
            
            <div className="glass-panel p-1.5 rounded-2xl inline-flex">
              {['all', 'social', 'video', 'web'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2.5 rounded-xl text-sm font-bold capitalize transition-all duration-300 ${activeTab === tab ? (darkMode ? 'bg-white/10 text-white shadow-lg' : 'bg-white text-black shadow-lg') : (darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-black')}`}
                >
                  {tab === 'social' ? 'Social Media' : tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPortfolio.map((item) => (
              <RevealOnScroll key={item.id}>
                <div className="group relative rounded-[2rem] overflow-hidden aspect-[4/3] cursor-pointer glass-card border-0">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Glass Hover Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 backdrop-blur-[2px]">
                    <div className="glass-panel p-6 rounded-3xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <span className="text-cyan-400 text-xs font-bold uppercase tracking-wider mb-1 block">{item.type}</span>
                      <h4 className="text-white text-lg font-bold mb-0">{item.title}</h4>
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* --- Stats Banner --- */}
      <div className="py-20 px-4 relative z-10">
        <div className="max-w-7xl mx-auto glass-card rounded-[3rem] p-12 bg-gradient-to-r from-cyan-600 to-violet-600 border-none">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/20">
             {[
               { num: '150+', label: 'Clients Served' },
               { num: '98%', label: 'Retention Rate' },
               { num: '$10M+', label: 'Revenue Generated' },
               { num: '24/7', label: 'Support Team' }
             ].map((stat, i) => (
               <div key={i} className="p-4 text-white">
                 <div className="text-4xl md:text-5xl font-extrabold mb-1 tracking-tight">{stat.num}</div>
                 <div className="text-cyan-100 font-medium text-sm uppercase tracking-wide opacity-80">{stat.label}</div>
               </div>
             ))}
          </div>
        </div>
      </div>

      {/* --- Contact Section --- */}
      <section id="contact" className="py-24 px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <RevealOnScroll>
              <h2 className="text-sm font-bold tracking-wide text-cyan-500 uppercase mb-2">Get In Touch</h2>
              <h3 className="text-4xl sm:text-6xl font-bold mb-6">Let's Create<br/>Something Real.</h3>
              <p className={`text-lg mb-8 leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Schedule a free audit or send us a message. We analyze your current presence and provide a roadmap to growth.
              </p>
              
              <div className="space-y-6">
                {[
                  { icon: <MapPin />, title: 'Visit Us', text: '123 Creative Ave, Tech District, NY' },
                  { icon: <Mail />, title: 'Email Us', text: 'hello@agencyx.com' },
                  { icon: <Phone />, title: 'Call Us', text: '+1 (555) 123-4567' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 glass-panel p-4 rounded-2xl">
                    <div className={`p-3 rounded-xl bg-cyan-500/10 text-cyan-500`}>
                      {React.cloneElement(item.icon, { size: 24 })}
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{item.title}</h4>
                      <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </RevealOnScroll>

            {/* Formspree Form */}
            <RevealOnScroll delay={200}>
              <div className="glass-card p-8 md:p-10 rounded-[2.5rem]">
                <form action="https://formspree.io/f/YOUR_ID_HERE" method="POST" className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className={`text-sm font-bold ml-1 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>Name</label>
                      <input type="text" name="name" required className={`w-full px-5 py-4 rounded-xl outline-none transition-all glass-button ${darkMode ? 'text-white focus:bg-white/10' : 'text-slate-900 focus:bg-black/5'}`} placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <label className={`text-sm font-bold ml-1 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>Email</label>
                      <input type="email" name="email" required className={`w-full px-5 py-4 rounded-xl outline-none transition-all glass-button ${darkMode ? 'text-white focus:bg-white/10' : 'text-slate-900 focus:bg-black/5'}`} placeholder="john@example.com" />
                    </div>
                  </div>

                  <div className="space-y-2">
                      <label className={`text-sm font-bold ml-1 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>Service</label>
                      <select name="service" className={`w-full px-5 py-4 rounded-xl outline-none transition-all glass-button ${darkMode ? 'text-white focus:bg-white/10 [&>option]:bg-slate-900' : 'text-slate-900 focus:bg-black/5'}`}>
                        <option>Social Media Marketing</option>
                        <option>Web Development</option>
                        <option>Video Production</option>
                        <option>SEO & PPC</option>
                      </select>
                  </div>

                  <div className="space-y-2">
                    <label className={`text-sm font-bold ml-1 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>Message</label>
                    <textarea name="message" rows={4} required className={`w-full px-5 py-4 rounded-xl outline-none transition-all glass-button ${darkMode ? 'text-white focus:bg-white/10' : 'text-slate-900 focus:bg-black/5'}`} placeholder="Tell us about your goals..."></textarea>
                  </div>

                  <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-4 rounded-xl transition-all transform hover:scale-[1.02] shadow-lg shadow-cyan-600/30 flex items-center justify-center gap-2">
                    Send Message <Sparkles size={20} />
                  </button>
                </form>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="py-12 border-t border-white/10 relative z-10 glass-panel mt-12 rounded-t-[3rem] mx-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-xl overflow-hidden shadow-md">
                <img 
                  src="/WhatsApp Image 2026-01-03 at 15.23.02.jpeg" 
                  className="w-full h-full object-cover" 
                  alt="Logo" 
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement.innerHTML = `<div class="w-full h-full bg-cyan-500 flex items-center justify-center text-white"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></svg></div>`;
                  }}
                />
             </div>
            <span className="font-bold text-xl">AGENCY<span className="text-cyan-500">X</span></span>
          </div>
          <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>© 2024 AgencyX. All rights reserved.</p>
          <div className="flex gap-4">
            {[<Instagram />, <Twitter />, <Facebook />, <Youtube />].map((icon, i) => (
              <a key={i} href="#" className={`p-3 rounded-full transition-colors glass-button ${darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-black'}`}>
                {React.cloneElement(icon, { size: 18 })}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;