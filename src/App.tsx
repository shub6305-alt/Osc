import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  HardHat, 
  Factory, 
  Route, 
  ShieldCheck, 
  Clock, 
  Award, 
  ChevronRight, 
  Menu, 
  X,
  Calculator,
  ArrowRight,
  CheckCircle2,
  Building2,
  Users,
  BarChart3,
  FileText,
  MapPin,
  DollarSign,
  Upload,
  ChevronLeft
} from 'lucide-react';
import { SERVICES, PROJECTS, TESTIMONIALS } from './constants';
import { Project } from './types';

// --- Components ---

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-onyx/95 backdrop-blur-md py-3 border-b border-white/10' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gold flex items-center justify-center font-display font-bold text-onyx text-xl">O</div>
          <span className="font-display font-bold text-xl tracking-tighter uppercase">Onyx Strong</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          {['Services', 'Portfolio', 'Safety', 'Estimator', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium uppercase tracking-widest hover:text-gold transition-colors">
              {item}
            </a>
          ))}
          <button className="bg-gold text-onyx px-6 py-2 text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors">
            Request Quote
          </button>
        </nav>

        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-onyx border-b border-white/10 p-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {['Services', 'Portfolio', 'Safety', 'Estimator', 'Contact'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-lg font-bold uppercase tracking-widest py-2 border-b border-white/5" onClick={() => setIsMenuOpen(false)}>
                  {item}
                </a>
              ))}
              <button className="bg-gold text-onyx w-full py-4 font-bold uppercase tracking-widest mt-4">
                Request Quote
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      {/* Video Background Placeholder - Using a high-quality image with overlay for simulation */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=2070" 
          alt="Construction Site" 
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-onyx via-onyx/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="h-[1px] w-12 bg-gold"></span>
            <span className="text-gold font-bold uppercase tracking-[0.3em] text-sm">Engineering Resilience</span>
          </div>
          <h1 className="text-6xl md:text-8xl mb-8 leading-[0.9]">
            Building <span className="text-gold">Legacies</span> That Last.
          </h1>
          <p className="text-lg text-gray-400 mb-10 max-w-lg leading-relaxed">
            Onyx Strong delivers turnkey construction and structural engineering solutions for the world's most demanding industrial and civil projects.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button className="bg-gold text-onyx px-8 py-4 font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-white transition-all group">
              Explore Services <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="border border-white/20 px-8 py-4 font-bold uppercase tracking-widest hover:bg-white/10 transition-all">
              View Portfolio
            </button>
          </div>
        </motion.div>
      </div>

      {/* Trust Signals */}
      <div className="absolute bottom-0 left-0 w-full bg-white/5 backdrop-blur-sm border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-between items-center gap-8">
          <div className="flex items-center gap-4">
            <span className="text-4xl font-display font-bold text-gold">25+</span>
            <span className="text-xs uppercase tracking-widest text-gray-400 font-bold leading-tight">Years in<br/>Industry</span>
          </div>
          <div className="flex items-center gap-4">
            <ShieldCheck className="text-gold w-8 h-8" />
            <span className="text-xs uppercase tracking-widest text-gray-400 font-bold leading-tight">ISO 9001:2015<br/>Certified</span>
          </div>
          <div className="flex items-center gap-4">
            <Award className="text-gold w-8 h-8" />
            <span className="text-xs uppercase tracking-widest text-gray-400 font-bold leading-tight">Safety Excellence<br/>Award 2025</span>
          </div>
          <div className="hidden lg:flex items-center gap-4">
            <Clock className="text-gold w-8 h-8" />
            <span className="text-xs uppercase tracking-widest text-gray-400 font-bold leading-tight">99.8% Project<br/>Uptime</span>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  return (
    <section id="services" className="py-24 bg-onyx">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl mb-4">Core <span className="text-gold">Superstructure</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Our engineering capabilities span across the entire lifecycle of heavy construction, from BIM modeling to structural execution.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {SERVICES.map((service, idx) => (
            <motion.div 
              key={service.title}
              whileHover={{ y: -10 }}
              className="bg-steel/10 border border-white/5 p-10 group hover:border-gold/50 transition-all"
            >
              <div className="w-16 h-16 bg-gold/10 flex items-center justify-center mb-8 group-hover:bg-gold transition-colors">
                {service.icon === 'HardHat' && <HardHat className="text-gold group-hover:text-onyx w-8 h-8" />}
                {service.icon === 'Factory' && <Factory className="text-gold group-hover:text-onyx w-8 h-8" />}
                {service.icon === 'Route' && <Route className="text-gold group-hover:text-onyx w-8 h-8" />}
              </div>
              <h3 className="text-2xl mb-4">{service.title}</h3>
              <p className="text-gray-400 mb-8 text-sm leading-relaxed">{service.description}</p>
              <ul className="space-y-3 mb-8">
                {service.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-300">
                    <CheckCircle2 className="text-gold w-4 h-4" /> {f}
                  </li>
                ))}
              </ul>
              <button className="text-gold font-bold uppercase tracking-widest text-xs flex items-center gap-2 group-hover:gap-4 transition-all">
                Learn More <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const OnyxStandard = () => {
  return (
    <section id="safety" className="py-24 bg-white text-onyx">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-gold font-bold uppercase tracking-[0.3em] text-sm mb-4 block">The Onyx Standard</span>
          <h2 className="text-4xl md:text-5xl mb-8 leading-tight">Uncompromising Safety. <br/>Superior Materials.</h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            At Onyx Strong, safety isn't just a protocol—it's our foundation. We utilize advanced BIM integration and real-time site monitoring to ensure every project meets the highest global standards of structural integrity.
          </p>
          
          <div className="grid grid-cols-2 gap-8">
            <div className="flex flex-col gap-2">
              <div className="w-12 h-12 bg-onyx text-white flex items-center justify-center rounded-sm">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="font-bold uppercase text-sm mt-2">Zero-Harm Policy</h4>
              <p className="text-xs text-gray-500">Industry-leading safety metrics across all sites.</p>
            </div>
            <div className="flex flex-col gap-2">
              <div className="w-12 h-12 bg-onyx text-white flex items-center justify-center rounded-sm">
                <Building2 className="w-6 h-6" />
              </div>
              <h4 className="font-bold uppercase text-sm mt-2">Grade-A Steel</h4>
              <p className="text-xs text-gray-500">Only the highest tensile strength materials used.</p>
            </div>
          </div>
        </div>
        
        <div className="relative">
          <img 
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1000" 
            alt="Safety Inspection" 
            className="w-full h-[500px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-8 -left-8 bg-gold p-8 max-w-[250px]">
            <p className="text-onyx font-bold uppercase tracking-tighter text-2xl leading-none mb-2">100%</p>
            <p className="text-onyx text-xs font-bold uppercase tracking-widest">Compliance with International Building Codes</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProjectTracker = () => {
  return (
    <section className="py-16 bg-onyx border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap justify-between items-end gap-8 mb-12">
          <div>
            <h2 className="text-3xl mb-2">Live Project <span className="text-gold">Tracker</span></h2>
            <p className="text-gray-500 text-sm">Real-time status of our engineering operations globally.</p>
          </div>
          <div className="flex gap-8">
            <div className="text-center">
              <p className="text-3xl font-display font-bold text-gold">14</p>
              <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Underway</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-display font-bold text-white">482</p>
              <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Completed</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {['Structural Hub', 'Bridge Alpha', 'Tunnel X', 'Power Plant 4'].map((name, i) => (
            <div key={name} className="bg-steel/5 border border-white/5 p-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">{name}</p>
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-gold animate-pulse' : 'bg-green-500'}`}></span>
                  <span className="text-[10px] uppercase font-bold text-gray-300">{i === 0 ? 'Active Phase' : 'Finalized'}</span>
                </div>
              </div>
              <BarChart3 className="text-white/20 w-5 h-5" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectShowcase = () => {
  const [activeProject, setActiveProject] = useState<Project>(PROJECTS[0]);
  const [showAfter, setShowAfter] = useState(false);

  return (
    <section id="portfolio" className="py-24 bg-onyx">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <h2 className="text-4xl md:text-5xl">Proof of <span className="text-gold">Work</span></h2>
          <div className="flex gap-2">
            {PROJECTS.map(p => (
              <button 
                key={p.id}
                onClick={() => setActiveProject(p)}
                className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-all ${activeProject.id === p.id ? 'bg-gold text-onyx' : 'bg-steel/20 text-gray-400 hover:bg-steel/40'}`}
              >
                {p.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative group overflow-hidden bg-steel/20 aspect-video">
            <AnimatePresence mode="wait">
              <motion.img 
                key={showAfter ? 'after' : 'before'}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                src={showAfter ? activeProject.afterImage : activeProject.beforeImage} 
                alt={activeProject.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
            
            <div className="absolute top-6 left-6 bg-onyx/80 backdrop-blur-md px-4 py-2 border border-white/10">
              <p className="text-[10px] font-bold uppercase tracking-widest text-gold">{showAfter ? 'After Completion' : 'Site Progress'}</p>
            </div>

            <button 
              onClick={() => setShowAfter(!showAfter)}
              className="absolute bottom-6 right-6 bg-gold text-onyx px-6 py-3 font-bold uppercase tracking-widest text-xs flex items-center gap-2 hover:bg-white transition-all shadow-xl"
            >
              Toggle {showAfter ? 'Before' : 'After'}
            </button>
          </div>

          <div>
            <span className="text-gold font-bold uppercase tracking-[0.2em] text-xs mb-4 block">{activeProject.category}</span>
            <h3 className="text-3xl mb-6">{activeProject.title}</h3>
            <p className="text-gray-400 mb-8 leading-relaxed">{activeProject.description}</p>
            
            <div className="grid grid-cols-2 gap-6 mb-10">
              <div className="border-l-2 border-gold pl-4">
                <p className="text-[10px] uppercase font-bold text-gray-500 mb-1">Status</p>
                <p className="text-sm font-bold uppercase tracking-widest">{activeProject.status}</p>
              </div>
              <div className="border-l-2 border-gold pl-4">
                <p className="text-[10px] uppercase font-bold text-gray-500 mb-1">Timeline</p>
                <p className="text-sm font-bold uppercase tracking-widest">18 Months</p>
              </div>
            </div>

            <button className="flex items-center gap-4 text-white font-bold uppercase tracking-widest text-xs group">
              View Case Study <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-gold group-hover:border-gold transition-all"><ChevronRight className="w-4 h-4 group-hover:text-onyx" /></div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const SmartEstimator = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    type: 'Civil',
    size: '',
    complexity: 'Standard'
  });

  const calculateEstimate = () => {
    const base = formData.type === 'Civil' ? 150 : formData.type === 'Industrial' ? 250 : 350;
    const multiplier = formData.complexity === 'High' ? 1.5 : formData.complexity === 'Standard' ? 1 : 0.8;
    const size = parseInt(formData.size) || 0;
    const min = (base * size * multiplier * 0.9).toLocaleString();
    const max = (base * size * multiplier * 1.1).toLocaleString();
    return `$${min} - $${max}`;
  };

  return (
    <section id="estimator" className="py-24 bg-steel/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gold/5 -skew-x-12 translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl mb-6">Smart <span className="text-gold">Estimator</span></h2>
            <p className="text-gray-400 mb-8 max-w-md">Get a preliminary consultation range for your project based on our historical engineering data.</p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-onyx/50 border border-white/5">
                <Calculator className="text-gold w-6 h-6" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest">Data-Driven</p>
                  <p className="text-[10px] text-gray-500">Based on 500+ completed projects</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-onyx/50 border border-white/5">
                <FileText className="text-gold w-6 h-6" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest">Instant Range</p>
                  <p className="text-[10px] text-gray-500">Non-binding preliminary quote</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-onyx border border-white/10 p-10 shadow-2xl">
            <div className="flex justify-between mb-8">
              {[1, 2, 3].map(s => (
                <div key={s} className={`h-1 flex-1 mx-1 ${step >= s ? 'bg-gold' : 'bg-white/10'}`}></div>
              ))}
            </div>

            {step === 1 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <h4 className="text-xl mb-6 uppercase tracking-tight">Project Category</h4>
                <div className="grid grid-cols-1 gap-3">
                  {['Civil', 'Industrial', 'Infrastructure'].map(type => (
                    <button 
                      key={type}
                      onClick={() => { setFormData({...formData, type}); setStep(2); }}
                      className={`p-4 border text-left flex justify-between items-center transition-all ${formData.type === type ? 'border-gold bg-gold/5' : 'border-white/10 hover:border-white/30'}`}
                    >
                      <span className="font-bold uppercase tracking-widest text-xs">{type} Engineering</span>
                      <ChevronRight className="w-4 h-4 text-gold" />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <h4 className="text-xl mb-6 uppercase tracking-tight">Project Scale</h4>
                <div className="space-y-6">
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 block mb-2">Square Footage (Est.)</label>
                    <input 
                      type="number" 
                      placeholder="e.g. 50000"
                      className="w-full bg-steel/10 border border-white/10 p-4 text-white focus:outline-none focus:border-gold transition-all"
                      value={formData.size}
                      onChange={(e) => setFormData({...formData, size: e.target.value})}
                    />
                  </div>
                  <div className="flex gap-4">
                    <button onClick={() => setStep(1)} className="flex-1 py-4 border border-white/10 font-bold uppercase tracking-widest text-xs hover:bg-white/5">Back</button>
                    <button onClick={() => setStep(3)} className="flex-1 py-4 bg-gold text-onyx font-bold uppercase tracking-widest text-xs hover:bg-white">Next</button>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <h4 className="text-xl mb-6 uppercase tracking-tight">Estimation Result</h4>
                <div className="bg-gold/10 border border-gold/30 p-8 text-center mb-8">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Preliminary Range</p>
                  <p className="text-4xl font-display font-bold text-gold">{calculateEstimate()}</p>
                </div>
                <p className="text-[10px] text-gray-500 text-center mb-8 leading-relaxed">
                  *This is a preliminary estimate based on average material and labor costs. Final pricing requires a full structural audit.
                </p>
                <button onClick={() => setStep(1)} className="w-full py-4 bg-white text-onyx font-bold uppercase tracking-widest text-xs hover:bg-gold transition-all">
                  Start New Calculation
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const QuoteModule = () => {
  return (
    <section id="contact" className="py-24 bg-onyx">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-gold p-12 md:p-20 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-onyx text-4xl md:text-6xl mb-6 leading-none">Request a <br/>Structural <span className="text-white">Audit</span></h2>
            <p className="text-onyx/70 font-medium mb-10 max-w-md">Ready to build your legacy? Our engineering team is standing by to review your blueprints and provide a comprehensive turnkey proposal.</p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-onyx text-white flex items-center justify-center">
                  <MapPin className="w-6 h-6" />
                </div>
                <p className="text-onyx font-bold uppercase tracking-widest text-sm">Global Operations HQ</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-onyx text-white flex items-center justify-center">
                  <Users className="w-6 h-6" />
                </div>
                <p className="text-onyx font-bold uppercase tracking-widest text-sm">24/7 Site Support</p>
              </div>
            </div>
          </div>

          <form className="bg-onyx p-8 space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input type="text" placeholder="Project Location" className="w-full bg-steel/10 border border-white/5 p-4 text-xs font-bold uppercase tracking-widest focus:outline-none focus:border-gold" />
              <select className="w-full bg-steel/10 border border-white/5 p-4 text-xs font-bold uppercase tracking-widest focus:outline-none focus:border-gold text-gray-400">
                <option>Estimated Budget</option>
                <option>$1M - $5M</option>
                <option>$5M - $20M</option>
                <option>$20M+</option>
              </select>
            </div>
            <div className="relative border-2 border-dashed border-white/10 p-8 text-center hover:border-gold/50 transition-all cursor-pointer">
              <Upload className="w-8 h-8 text-gold mx-auto mb-2" />
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Upload Blueprints / BIM Files</p>
              <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" />
            </div>
            <textarea placeholder="Project Details" rows={4} className="w-full bg-steel/10 border border-white/5 p-4 text-xs font-bold uppercase tracking-widest focus:outline-none focus:border-gold"></textarea>
            <button className="w-full bg-gold text-onyx py-4 font-bold uppercase tracking-widest text-xs hover:bg-white transition-all">
              Submit Proposal Request
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

const TestimonialSlider = () => {
  const [current, setCurrent] = useState(0);

  return (
    <section className="py-24 bg-onyx border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-1 bg-gold mb-12"></div>
          
          <AnimatePresence mode="wait">
            <motion.div 
              key={current}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-3xl"
            >
              <p className="text-2xl md:text-3xl font-display italic mb-12 leading-relaxed">
                "{TESTIMONIALS[current].content}"
              </p>
              <div className="flex items-center justify-center gap-4">
                <img src={TESTIMONIALS[current].avatar} alt={TESTIMONIALS[current].name} className="w-16 h-16 rounded-full grayscale" />
                <div className="text-left">
                  <p className="font-bold uppercase tracking-widest text-gold">{TESTIMONIALS[current].name}</p>
                  <p className="text-xs text-gray-500 uppercase font-bold">{TESTIMONIALS[current].role} — {TESTIMONIALS[current].company}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex gap-4 mt-16">
            <button 
              onClick={() => setCurrent((current - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
              className="w-12 h-12 border border-white/10 flex items-center justify-center hover:bg-gold hover:text-onyx transition-all"
            >
              <ChevronLeft />
            </button>
            <button 
              onClick={() => setCurrent((current + 1) % TESTIMONIALS.length)}
              className="w-12 h-12 border border-white/10 flex items-center justify-center hover:bg-gold hover:text-onyx transition-all"
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-onyx border-t border-white/10 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gold flex items-center justify-center font-display font-bold text-onyx text-xl">O</div>
              <span className="font-display font-bold text-xl tracking-tighter uppercase">Onyx Strong</span>
            </div>
            <p className="text-gray-500 max-w-sm text-sm leading-relaxed">
              Leading the global construction industry through engineering precision, safety excellence, and uncompromising material quality.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Quick Links</h4>
            <ul className="space-y-3 text-gray-500 text-xs font-bold uppercase tracking-widest">
              <li><a href="#" className="hover:text-gold">BIM Integration</a></li>
              <li><a href="#" className="hover:text-gold">Client Portal</a></li>
              <li><a href="#" className="hover:text-gold">Safety Reports</a></li>
              <li><a href="#" className="hover:text-gold">Careers</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Contact</h4>
            <ul className="space-y-3 text-gray-500 text-xs font-bold uppercase tracking-widest">
              <li>1200 Industrial Blvd</li>
              <li>Steel City, SC 29401</li>
              <li>+1 (800) ONYX-STR</li>
              <li>contact@onyxstrong.com</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-wrap justify-between gap-4 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-600">
          <p>© 2026 Onyx Strong Construction & Engineering. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-gold">Privacy Policy</a>
            <a href="#" className="hover:text-gold">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen selection:bg-gold selection:text-onyx">
      <Header />
      <main>
        <Hero />
        <ProjectTracker />
        <Services />
        <OnyxStandard />
        <ProjectShowcase />
        <SmartEstimator />
        <TestimonialSlider />
        <QuoteModule />
      </main>
      <Footer />
      
      {/* Schema.org Markup */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ConstructionBusiness",
          "name": "Onyx Strong Construction & Engineering",
          "image": "https://picsum.photos/seed/onyx-logo/800/600",
          "description": "Professional engineering and construction services specializing in civil, industrial, and infrastructure projects.",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "1200 Industrial Blvd",
            "addressLocality": "Steel City",
            "addressRegion": "SC",
            "postalCode": "29401",
            "addressCountry": "US"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": 32.7765,
            "longitude": -79.9311
          },
          "url": "https://onyxstrong.com",
          "telephone": "+18006699787",
          "openingHoursSpecification": [
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              "opens": "08:00",
              "closes": "18:00"
            }
          ]
        })}
      </script>
    </div>
  );
}
