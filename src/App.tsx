import React, { useState } from 'react';
import { 
  BarChart3, 
  Target, 
  Zap, 
  ShieldCheck, 
  MessageCircle, 
  CheckCircle2, 
  ArrowRight, 
  Globe, 
  Cpu, 
  LineChart, 
  Activity,
  ChevronDown,
  ChevronUp,
  Facebook,
  Search,
  Layers,
  Settings,
  Bug,
  Smartphone
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const WHATSAPP_URL = "https://wa.me/8801820701947";



interface SkillBadgeProps {
  name: string;
  key?: React.Key;
}

const SkillBadge = ({ name }: SkillBadgeProps) => (
  <div className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium flex items-center gap-2">
    <CheckCircle2 size={14} />
    {name}
  </div>
);
const ServiceCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="glass-card p-6 flex flex-col gap-4"
  >
    <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-semibold text-white">{title}</h3>
    <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
  </motion.div>
);

const PricingCard = ({ tier, price, features, highlighted = false }: { tier: string, price: string, features: string[], highlighted?: boolean }) => (
  <div className={`glass-card p-8 flex flex-col gap-6 ${highlighted ? 'ring-2 ring-blue-500 bg-blue-500/5' : ''}`}>
    <div>
      <h3 className="text-lg font-medium text-slate-400">{tier}</h3>
      <div className="text-4xl font-bold text-white mt-2">{price}</div>
    </div>
    <ul className="flex flex-col gap-3 flex-grow">
      {features.map((feature, i) => (
        <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
          <CheckCircle2 size={16} className="text-emerald-400 mt-0.5 shrink-0" />
          {feature}
        </li>
      ))}
    </ul>
    <a 
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`w-full py-3 rounded-xl font-semibold text-center transition-all ${
        highlighted 
        ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20' 
        : 'bg-white/10 hover:bg-white/20 text-white'
      }`}
    >
      Get Started
    </a>
  </div>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/10">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left hover:text-blue-400 transition-colors"
      >
        <span className="text-lg font-medium pr-8">{question}</span>
        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-slate-400 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-xl flex items-center justify-center text-white">
              <BarChart3 size={20} />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">DataTrack<span className="text-blue-500">Pro</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#expertise" className="hover:text-white transition-colors">Expertise</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          </div>
          <a 
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-emerald-500 hover:text-white transition-all flex items-center gap-2"
          >
            <MessageCircle size={18} />
            Contact Me
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider mb-6">
              <Zap size={14} />
              Conversion Tracking Expert
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-white leading-[1.1] mb-6">
              Stop Flying Blind. <br />
              <span className="gradient-text">Scale with Data.</span>
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed mb-8 max-w-xl">
              I specialize in GA4, GTM, and Server-Side Tracking to ensure your marketing data is 100% accurate and future-proofed against iOS restrictions.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all flex items-center gap-2 shadow-xl shadow-blue-500/20"
              >
                Message Me on WhatsApp
                <ArrowRight size={20} />
              </a>
              <div className="flex items-center gap-4 px-6 py-4 glass-card">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-950 bg-slate-800 flex items-center justify-center text-[10px] font-bold">
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <div className="text-sm">
                  <div className="text-white font-bold">50+ Clients</div>
                  <div className="text-slate-500">Trust my tracking</div>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-emerald-500/20 blur-3xl rounded-full" />
            <div className="glass-card p-8 relative overflow-hidden">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="text-xs font-mono text-slate-500">tracking_status: active</div>
              </div>
              <div className="space-y-6">
                <div className="h-4 w-2/3 bg-white/5 rounded-full" />
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-24 bg-blue-500/10 rounded-xl border border-blue-500/20 p-4 flex flex-col justify-between">
                    <div className="text-[10px] text-blue-400 font-bold uppercase">Conversion Rate</div>
                    <div className="text-2xl font-bold text-white">+24.8%</div>
                  </div>
                  <div className="h-24 bg-emerald-500/10 rounded-xl border border-emerald-500/20 p-4 flex flex-col justify-between">
                    <div className="text-[10px] text-emerald-400 font-bold uppercase">Data Accuracy</div>
                    <div className="text-2xl font-bold text-white">100%</div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Server-Side Processing</span>
                    <span className="text-emerald-400">Live</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '85%' }}
                      transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
                      className="h-full bg-emerald-500"
                    />
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/50 border border-white/5 font-mono text-[10px] text-slate-500">
                  {`{ "event": "purchase", "value": 145.00, "currency": "USD", "method": "CAPI" }`}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="expertise" className="py-20 px-6 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4">Skills & Expertise</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              I bring professional-grade expertise across the entire Google and Meta marketing ecosystem.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Google Analytics 4 (GA4)", "Google Ads", "Google Marketing Platform", 
              "Google Tag Manager (GTM)", "Facebook Analytics", "Facebook Ads", 
              "Conversion Rate Optimization (CRO)", "Conversion Funnel Strategy", 
              "Facebook Pixel & CAPI", "Server-Side Tracking"
            ].map((skill, i) => (
              <SkillBadge key={i} name={skill} />
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4">What I Deliver</h2>
              <p className="text-slate-400 max-w-xl">
                Comprehensive tracking solutions designed to bypass ad blockers and iOS restrictions.
              </p>
            </div>
            <a 
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 font-semibold flex items-center gap-2 hover:text-blue-300 transition-colors"
            >
              View all services <ArrowRight size={18} />
            </a>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ServiceCard 
              icon={Layers}
              title="GTM & GA4 Setup"
              description="Full audit, configuration, and debugging of your Google Tag Manager and GA4 property."
            />
            <ServiceCard 
              icon={Target}
              title="eCommerce Tracking"
              description="Advanced tracking for View Item, Add to Cart, Checkout, and Purchase events."
            />
            <ServiceCard 
              icon={Cpu}
              title="Server-Side Tracking"
              description="Bypass iOS restrictions and ad blockers to capture 100% of your conversion data."
            />
            <ServiceCard 
              icon={Facebook}
              title="Meta Pixel & CAPI"
              description="Seamless integration of Facebook Pixel and Conversions API for better ad optimization."
            />
            <ServiceCard 
              icon={Settings}
              title="Custom Event Tracking"
              description="Tracking for forms, button clicks, phone calls, and complex iframe interactions."
            />
            <ServiceCard 
              icon={Bug}
              title="Tracking Bug Fixes"
              description="Fixing duplicate tags, missing values, and firing issues in your current setup."
            />
          </div>
        </div>
      </section>

      {/* Platforms Section */}
      <section className="py-20 px-6 bg-slate-900/30 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-center text-slate-500 font-bold uppercase tracking-widest text-sm mb-12">Supported Platforms</h3>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all">
            {["Shopify", "WooCommerce", "Wix", "ClickFunnels", "GoHighLevel", "Magento", "Squarespace"].map((p, i) => (
              <span key={i} className="text-2xl font-bold text-slate-300">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4">Compare Packages</h2>
            <p className="text-slate-400">Choose the right level of tracking for your business needs.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <PricingCard 
              tier="Basic"
              price="$45"
              features={[
                "Google Analytics 4 Setup",
                "GTM Integration",
                "First-visit & Page-view",
                "Session-start Enable",
                "GTM Data Layer Setup",
                "Basic Audit"
              ]}
            />
            <PricingCard 
              tier="Standard"
              price="$85"
              highlighted={true}
              features={[
                "Everything in Basic",
                "Enhanced Measurement Events",
                "Google Ads Conversions",
                "Scroll Depth Tracking",
                "Lead Form Tracking",
                "Booking & Call Tracking",
                "14 Days Support"
              ]}
            />
            <PricingCard 
              tier="Premium"
              price="$145"
              features={[
                "Everything in Standard",
                "GA4 eCommerce Tracking",
                "GAds Enhanced Conversions",
                "GAds Remarketing Setup",
                "Cross-Domain Tracking",
                "Server-Side Tracking Setup",
                "Priority Support"
              ]}
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-6 bg-slate-900/30">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-12 text-center">Frequently Asked Questions</h2>
          <div className="space-y-2">
            <FAQItem 
              question="What do you need from me to get started?"
              answer="I will need Admin access to your Website backend (e.g., Shopify/WordPress login), Google Tag Manager, Google Analytics 4, and your Google Ads/Facebook Business Manager accounts. If you don't have these set up yet, I can guide you through creating them!"
            />
            <FAQItem 
              question="Do you use plugins or Google Tag Manager for tracking?"
              answer="I exclusively use Google Tag Manager (GTM) for tracking setups. It is the industry standard. It keeps your website speed fast, allows for advanced custom coding, and ensures data is passed cleanly without relying on clunky, outdated plugins."
            />
            <FAQItem 
              question="Can you fix my current GA4 tracking errors?"
              answer="Absolutely. If you are experiencing duplicate data, missing purchase values, or tags not firing correctly, I will perform a complete audit via GTM Preview mode and fix the data layer bugs."
            />
            <FAQItem 
              question="What is Server-Side Tracking and do I need it?"
              answer="Due to iOS 14.5+ updates and intelligent tracking prevention (ITP) from browsers like Safari and Brave, standard browser tracking misses 15-30% of your data. Server-Side Tracking bypasses these restrictions, feeding exact data to Facebook and Google to highly optimize your ad spend."
            />
            <FAQItem 
              question="Do you offer support after the order is completed?"
              answer="Yes! I provide up to 14 days of free post-delivery support. If you notice any discrepancies in your data or have questions on how to read your new GA4 reports, I am just a message away."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto glass-card p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-emerald-500 to-blue-500" />
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">Ready to Scale with <br /><span className="gradient-text">Crystal-Clear Analytics?</span></h2>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Data is the new oil. Let me help you refine it and maximize your ad ROI today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-10 py-5 rounded-2xl font-bold text-xl transition-all flex items-center justify-center gap-3"
            >
              <MessageCircle size={24} />
              Contact Me NOW
            </a>
            <div className="flex items-center gap-2 text-slate-400 font-medium">
              <ShieldCheck className="text-emerald-400" />
              14 Days Post-Delivery Support
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white">
              <BarChart3 size={16} />
            </div>
            <span className="text-lg font-bold text-white">DataTrackPro</span>
          </div>
          <p className="text-slate-500 text-sm">
            © 2026 DataTrackPro. Expert Analytics & Conversion Specialist.
          </p>
          <div className="flex items-center gap-6">
            <a href={WHATSAPP_URL} className="text-slate-400 hover:text-white transition-colors"><MessageCircle size={20} /></a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Globe size={20} /></a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Smartphone size={20} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
