
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// Fixed: BUSINESS_DATA is now correctly exported from types.ts
import { BUSINESS_DATA } from './types';
import { GoogleGenAI } from "@google/genai";

// --- Animation Variants ---
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { staggerChildren: 0.1 }
};

// --- Sub-components ---

/**
 * AI Troubleshooting Assistant for HVAC questions
 */
const AIHelp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [answer, setAnswer] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const askAI = async () => {
    if (!prompt.trim()) return;
    setIsTyping(true);
    setAnswer('');
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are an expert HVAC technician for Sugar Land Heating & Air. Answer the following customer question briefly and professionally: ${prompt}`,
      });
      setAnswer(response.text || "I'm sorry, I couldn't find an answer. Please call us for immediate help.");
    } catch (e) {
      setAnswer("Our AI assistant is currently cooling down. Please give us a call!");
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-24 right-4 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="bg-white rounded-3xl shadow-2xl border border-slate-100 w-80 mb-4 overflow-hidden"
          >
            <div className="bg-blue-600 p-4 text-white font-bold flex justify-between items-center">
              <span>Smart HVAC Help</span>
              <button onClick={() => setIsOpen(false)}><i className="fas fa-times"></i></button>
            </div>
            <div className="p-4 space-y-4">
              <div className="max-h-48 overflow-y-auto text-sm text-slate-600 bg-slate-50 p-3 rounded-xl min-h-[60px]">
                {isTyping ? (
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-blue-600 rounded-full animate-bounce delay-75"></span>
                    <span className="w-2 h-2 bg-blue-600 rounded-full animate-bounce delay-150"></span>
                  </div>
                ) : (answer || "Ask about AC maintenance, noises, or efficiency!")}
              </div>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="Ask a question..."
                  className="flex-1 px-3 py-2 bg-slate-100 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-600"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && askAI()}
                />
                <button 
                  onClick={askAI}
                  disabled={isTyping}
                  className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center text-3xl hover:scale-110 transition-transform active:scale-95"
      >
        <i className={`fas ${isOpen ? 'fa-times' : 'fa-robot'}`}></i>
      </button>
    </div>
  );
};

const StickyCallBar: React.FC = () => (
  <div className="fixed bottom-4 left-4 right-4 z-50 md:hidden">
    <motion.a 
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      href={`tel:${BUSINESS_DATA.phone}`} 
      className="flex items-center justify-between bg-orange-500 text-white font-bold px-6 py-4 rounded-2xl shadow-2xl active:scale-95 transition-transform"
    >
      <div className="flex flex-col">
        <span className="text-xs uppercase tracking-widest opacity-80">Need AC Help?</span>
        <span className="text-lg">Tap to Call Now</span>
      </div>
      <div className="bg-white/20 p-3 rounded-xl">
        <i className="fas fa-phone-alt"></i>
      </div>
    </motion.a>
  </div>
);

const Navbar: React.FC = () => (
  <nav className="bg-white/80 backdrop-blur-md border-b border-slate-100 py-3 sticky top-0 z-50">
    <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white text-xl shadow-lg">
          <i className="fas fa-snowflake"></i>
        </div>
        <div className="flex flex-col">
          <span className="text-lg font-bold text-slate-900 leading-tight">SUGAR LAND</span>
          <span className="text-[10px] font-bold text-blue-600 tracking-[0.2em] uppercase">Heating & Air</span>
        </div>
      </div>
      <div className="hidden lg:flex items-center gap-10">
        <div className="flex gap-8 text-sm font-semibold text-slate-600">
          <a href="#services" className="hover:text-blue-600 transition-colors">Services</a>
          <a href="#about" className="hover:text-blue-600 transition-colors">Why Us</a>
          <a href="#reviews" className="hover:text-blue-600 transition-colors">Reviews</a>
          <a href="#faq" className="hover:text-blue-600 transition-colors">FAQ</a>
        </div>
        <a 
          href={`tel:${BUSINESS_DATA.phone}`} 
          className="bg-slate-900 hover:bg-blue-600 text-white px-6 py-2.5 rounded-full font-bold transition-all flex items-center gap-2 text-sm shadow-md"
        >
          <i className="fas fa-phone-alt text-blue-400"></i>
          {BUSINESS_DATA.phone}
        </a>
      </div>
      <a href={`tel:${BUSINESS_DATA.phone}`} className="lg:hidden bg-blue-600 text-white p-2.5 rounded-lg">
        <i className="fas fa-phone-alt"></i>
      </a>
    </div>
  </nav>
);

const Hero: React.FC = () => (
  <section className="relative min-h-[85vh] flex items-center bg-slate-900 text-white overflow-hidden">
    <div className="absolute inset-0 z-0">
       <img 
        src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=2000" 
        alt="HVAC Tech" 
        className="w-full h-full object-cover opacity-30 mix-blend-overlay"
       />
       <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent"></div>
    </div>
    <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 lg:py-32 grid lg:grid-cols-2 gap-12 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 px-4 py-1.5 rounded-full text-sm font-bold mb-6 text-blue-400">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          LOCAL SUGAR LAND HVAC EXPERTS
        </div>
        <h1 className="text-5xl md:text-8xl font-black mb-8 leading-[1.05] tracking-tight">
          Keep Your <br/><span className="text-blue-400 text-glow">Cool</span> In The <br/>Texas Heat.
        </h1>
        <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-lg leading-relaxed font-medium">
          Sugar Land's top-rated heating and cooling specialists. Fast diagnostics, honest pricing, and elite-level service for your home.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a 
            href={`tel:${BUSINESS_DATA.phone}`}
            className="group bg-orange-500 hover:bg-orange-600 text-white px-8 py-5 rounded-2xl text-xl font-bold shadow-2xl transition-all flex items-center justify-center gap-3 overflow-hidden relative"
          >
            <span className="relative z-10">CALL NOW: {BUSINESS_DATA.phone}</span>
            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
          </a>
          <a 
            href="#contact"
            className="bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-xl text-white px-8 py-5 rounded-2xl text-xl font-bold transition-all flex items-center justify-center"
          >
            Free Quote
          </a>
        </div>
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="hidden lg:block relative"
      >
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 glass shadow-2xl">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-3xl shadow-lg">
              <i className="fas fa-star text-orange-400"></i>
            </div>
            <div>
              <div className="text-2xl font-bold">5.0 Star Rated</div>
              <div className="text-slate-400 font-medium">Based on 23 Google Reviews</div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="bg-white/5 p-4 rounded-xl border border-white/5 text-sm italic text-slate-300">
              "Best HVAC service in Sugar Land. Fixed our AC in under an hour!"
            </div>
            <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-slate-500">
              <span>Licensed & Insured</span>
              <span>Open Until 7PM</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const Services: React.FC = () => (
  <section id="services" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4">
      <motion.div 
        {...fadeInUp}
        className="text-center mb-20"
      >
        <h2 className="text-blue-600 font-bold uppercase tracking-[0.3em] text-sm mb-4">What We Do</h2>
        <h3 className="text-4xl md:text-6xl font-black text-slate-900 mb-6">Expert HVAC Solutions</h3>
        <p className="text-slate-500 max-w-2xl mx-auto text-lg">We handle everything from minor tune-ups to major system overhauls with precision and care.</p>
      </motion.div>
      <motion.div 
        variants={staggerContainer}
        initial="initial"
        whileInView="whileInView"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {BUSINESS_DATA.services.map((service, idx) => (
          <motion.div 
            key={idx} 
            variants={fadeInUp}
            className="group bg-slate-50 p-10 rounded-[2rem] border border-slate-100 hover:border-blue-200 hover:bg-white transition-all hover:shadow-2xl hover:-translate-y-2"
          >
            <div className="w-14 h-14 bg-white shadow-md text-blue-600 rounded-2xl flex items-center justify-center text-2xl mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
              <i className={`fas ${service.icon}`}></i>
            </div>
            <h4 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h4>
            <p className="text-slate-500 leading-relaxed font-medium">{service.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

const ServiceArea: React.FC = () => (
  <section className="py-24 bg-slate-950 text-white relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
       <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0 100 L100 0 L100 100 Z" fill="#3b82f6" />
       </svg>
    </div>
    <div className="max-w-7xl mx-auto px-4 relative z-10">
      <div className="flex flex-col lg:flex-row items-center gap-16">
        <div className="w-full lg:w-1/2">
          <h2 className="text-blue-500 font-bold uppercase tracking-[0.3em] text-sm mb-4">Service Area</h2>
          <h3 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Serving Our Sugar Land Neighbors</h3>
          <p className="text-slate-400 text-lg mb-12">We are local, based right here in Sugar Land, and we cover the entire Fort Bend area with speed and efficiency.</p>
          <div className="grid grid-cols-2 gap-4">
            {['Sugar Land', 'Missouri City', 'Richmond', 'Stafford', 'Greatwood', 'Sienna'].map((city, idx) => (
              <div key={idx} className="flex items-center gap-3 text-slate-300 font-bold">
                <i className="fas fa-check-circle text-blue-500"></i>
                {city}
              </div>
            ))}
          </div>
        </div>
        <div className="w-full lg:w-1/2">
          <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2rem] shadow-2xl relative overflow-hidden">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-blue-600/20 p-4 rounded-2xl">
                <i className="fas fa-map-marked-alt text-3xl text-blue-500"></i>
              </div>
              <div>
                <div className="text-sm font-bold uppercase text-slate-500">Physical Address</div>
                <div className="text-xl font-bold">{BUSINESS_DATA.address}</div>
              </div>
            </div>
            <div className="h-64 bg-slate-800 rounded-2xl flex items-center justify-center text-slate-500 font-bold uppercase tracking-widest text-xs text-center px-4">
              Providing Fast Response to all Sugar Land Zip Codes
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const FAQ: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-bold uppercase tracking-[0.3em] text-sm mb-4">Your Questions</h2>
          <h3 className="text-4xl md:text-5xl font-black text-slate-900">HVAC Insights</h3>
        </div>
        <div className="space-y-4">
          {BUSINESS_DATA.faqs.map((faq, idx) => (
            <div key={idx} className="border border-slate-100 rounded-3xl overflow-hidden bg-slate-50">
              <button 
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full text-left px-8 py-7 flex justify-between items-center transition-all hover:bg-slate-100/50"
              >
                <span className="font-bold text-xl text-slate-900 pr-8">{faq.question}</span>
                <div className={`w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center transition-all ${openIdx === idx ? 'bg-blue-600 border-blue-600 text-white rotate-180' : 'text-slate-400'}`}>
                  <i className="fas fa-chevron-down text-xs"></i>
                </div>
              </button>
              <AnimatePresence>
                {openIdx === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-8 pb-8 text-slate-500 font-medium leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact: React.FC = () => (
  <section id="contact" className="py-24 bg-blue-600 text-white relative overflow-hidden">
    <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
    <div className="max-w-7xl mx-auto px-4 relative z-10">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="text-4xl md:text-7xl font-black mb-8 leading-tight">Ready to Get <br/>Comfortable?</h2>
          <p className="text-blue-100 text-xl mb-12 font-medium max-w-lg">
            Whether it's an emergency repair or a routine check-up, our Sugar Land team is ready to serve. 
          </p>
          <div className="space-y-6">
             <a 
              href={`tel:${BUSINESS_DATA.phone}`}
              className="flex items-center gap-6 group bg-white/10 hover:bg-white/20 p-6 rounded-3xl transition-all border border-white/10"
            >
              <div className="w-14 h-14 bg-white text-blue-600 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                <i className="fas fa-phone-alt"></i>
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200">Instant Help Line</div>
                <div className="text-2xl md:text-3xl font-black">{BUSINESS_DATA.phone}</div>
              </div>
            </a>
            <div className="flex items-center gap-6 p-6">
              <div className="w-14 h-14 bg-white/10 text-white rounded-2xl flex items-center justify-center text-2xl border border-white/10">
                <i className="fas fa-clock"></i>
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200">Daily Hours</div>
                <div className="text-2xl font-black">Open Daily Until 7 PM</div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white p-10 md:p-12 rounded-[2.5rem] shadow-2xl text-slate-900">
          <h3 className="text-3xl font-black mb-8">Request Service</h3>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" placeholder="Your Name" className="w-full px-6 py-4 rounded-2xl bg-slate-100 border-none focus:ring-2 focus:ring-blue-600 outline-none font-bold" required />
              <input type="tel" placeholder="Phone Number" className="w-full px-6 py-4 rounded-2xl bg-slate-100 border-none focus:ring-2 focus:ring-blue-600 outline-none font-bold" required />
            </div>
            <input type="email" placeholder="Email Address" className="w-full px-6 py-4 rounded-2xl bg-slate-100 border-none focus:ring-2 focus:ring-blue-600 outline-none font-bold" required />
            <textarea placeholder="Tell us about the issue..." rows={4} className="w-full px-6 py-4 rounded-2xl bg-slate-100 border-none focus:ring-2 focus:ring-blue-600 outline-none font-bold" required></textarea>
            <button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-5 rounded-2xl transition-all shadow-xl text-lg uppercase tracking-widest">
              Submit Request
            </button>
            <p className="text-[10px] text-slate-400 text-center mt-6 uppercase font-black tracking-widest italic">
              * Phone calls are prioritized for emergency outages
            </p>
          </form>
        </div>
      </div>
    </div>
  </section>
);

const Footer: React.FC = () => (
  <footer className="bg-slate-950 text-white py-20 pb-32 md:pb-20">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
      <div className="lg:col-span-2">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white text-xl">
            <i className="fas fa-snowflake"></i>
          </div>
          <span className="text-2xl font-black tracking-tight uppercase">Sugar Land HVAC</span>
        </div>
        <p className="text-slate-500 max-w-sm font-medium leading-relaxed">
          The premier choice for Sugar Land homeowners seeking professional heating, cooling, and air quality solutions. Locally rooted, customer focused.
        </p>
      </div>
      <div>
        <h4 className="font-black text-sm uppercase tracking-[0.2em] text-blue-500 mb-6">Company</h4>
        <ul className="space-y-4 text-slate-400 font-bold text-sm">
          <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
          <li><a href="#about" className="hover:text-white transition-colors">Why Us</a></li>
          <li><a href="#reviews" className="hover:text-white transition-colors">Reviews</a></li>
          <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-black text-sm uppercase tracking-[0.2em] text-blue-500 mb-6">Contact</h4>
        <ul className="space-y-4 text-slate-400 font-bold text-sm">
          <li className="flex items-start gap-3">
            <i className="fas fa-map-marker-alt text-blue-500 mt-1"></i>
            {BUSINESS_DATA.address}
          </li>
          <li className="flex items-center gap-3">
            <i className="fas fa-phone-alt text-blue-500"></i>
            {BUSINESS_DATA.phone}
          </li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 mt-20 pt-10 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-600 text-[10px] font-black uppercase tracking-widest">
      <p>&copy; {new Date().getFullYear()} {BUSINESS_DATA.name}</p>
      <div className="flex gap-8">
        <a href="#" className="hover:text-white">Privacy</a>
        <a href="#" className="hover:text-white">Terms</a>
        <span>Lic: TACLA11345E (TBD)</span>
      </div>
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-blue-600 selection:text-white">
      <StickyCallBar />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <ServiceArea />
        <FAQ />
        <Contact />
      </main>
      <AIHelp />
      <Footer />
    </div>
  );
};

export default App;
