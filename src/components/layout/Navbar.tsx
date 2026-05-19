import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, MessageSquare, Truck, Shield } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Fleet', href: '#fleet' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white shadow-xl shadow-slate-200/50 py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className={`p-1.5 rounded-lg transition-all ${isScrolled ? 'bg-brand-black shadow-lg shadow-brand-black/10' : 'bg-brand-gold'}`}>
              <Shield className={`w-5 h-5 ${isScrolled ? 'text-brand-gold' : 'text-brand-black'}`} />
            </div>
            <div className="flex flex-col leading-none">
              <span className={`text-xl font-display font-semibold tracking-tight transition-colors ${
                isScrolled ? 'text-brand-black' : 'text-white'
              }`}>
                KATERERE <span className="text-brand-gold">LOGISTICS</span>
              </span>
              <span className={`text-[8px] font-bold uppercase tracking-[0.2em] transition-colors ${
                isScrolled ? 'text-brand-grey' : 'text-brand-gold/80'
              }`}>
                Moving Business Forward
              </span>
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-xs font-bold uppercase tracking-widest transition-colors ${
                  isScrolled ? 'text-brand-black/60 hover:text-brand-gold' : 'text-white/80 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#quote"
              className={`px-8 py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${
                isScrolled 
                  ? 'bg-brand-black text-white hover:bg-brand-gold hover:text-brand-black shadow-lg shadow-brand-black/20' 
                  : 'bg-brand-gold text-brand-black hover:bg-white shadow-lg shadow-brand-gold/20'
              }`}
            >
              Get a Proposal
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className={`md:hidden p-2 transition-colors ${isScrolled ? 'text-brand-black' : 'text-white'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu (Overlay) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-50 md:hidden bg-white flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-12">
              <div className="flex items-center gap-2">
                <Shield className="w-6 h-6 text-brand-gold" />
                <span className="text-xl font-display font-semibold text-brand-black tracking-tight">KATERERE LOGISTICS</span>
              </div>
              <button 
                className="p-2 text-brand-black"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <X className="w-8 h-8" />
              </button>
            </div>

            <div className="space-y-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-4xl font-semibold text-brand-black hover:text-brand-gold transition-colors tracking-tight"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="mt-auto space-y-4">
              <a 
                href="tel:0778593033"
                className="flex items-center justify-center gap-3 bg-brand-light text-brand-black py-4 rounded-xl font-bold uppercase text-xs tracking-widest border border-slate-200"
              >
                <Phone className="w-4 h-4 text-brand-gold" />
                Call Corporate Office
              </a>
              <a 
                href="https://wa.me/263778593033"
                className="flex items-center justify-center gap-3 bg-brand-gold text-brand-black py-4 rounded-xl font-bold uppercase text-xs tracking-widest shadow-lg"
              >
                <MessageSquare className="w-4 h-4" />
                WhatsApp Support
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
