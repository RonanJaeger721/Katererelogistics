import { Truck, Phone, MapPin, Mail, Shield, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-black text-white pt-24 pb-12 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="bg-brand-gold p-1.5 rounded-lg">
                <Shield className="w-5 h-5 text-brand-black" />
              </div>
              <span className="text-2xl font-display font-semibold tracking-tight">
                KATERERE <span className="text-brand-gold">LOGISTICS</span>
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Providing professional freight and transport solutions across Zimbabwe with a commitment to reliability and excellence.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-white/5 text-white hover:text-brand-gold hover:bg-white/10 flex items-center justify-center transition-all border border-white/5 rounded-lg">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-brand-gold font-bold uppercase tracking-widest text-xs mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {['Services', 'About Us', 'Fleet', 'Request Quote', 'FAQ'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '')}`} className="text-white/60 hover:text-white text-sm transition-colors flex items-center gap-2 group">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-gold/50 group-hover:bg-brand-gold transition-colors"></div>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-brand-gold font-bold uppercase tracking-widest text-xs mb-8">Logistics Services</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li className="hover:text-white transition-colors">Bulk Freight Movement</li>
              <li className="hover:text-white transition-colors">Retail Distribution</li>
              <li className="hover:text-white transition-colors">Commercial Cargo</li>
              <li className="hover:text-white transition-colors">National Transport</li>
              <li className="hover:text-white transition-colors">Supply Chain Support</li>
            </ul>
          </div>

          <div>
            <h4 className="text-brand-gold font-bold uppercase tracking-widest text-xs mb-8">Headquarters</h4>
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <MapPin className="w-5 h-5 text-brand-gold shrink-0" />
                <span className="text-sm leading-relaxed text-white/60">
                  101 Westpark, Zimphos, Msasa, Harare, Zimbabwe
                </span>
              </div>
              <div className="flex gap-4 items-center">
                <Phone className="w-5 h-5 text-brand-gold shrink-0" />
                <span className="text-lg font-bold text-white">077 859 3033</span>
              </div>
              <div className="bg-white/5 p-5 rounded-xl border border-white/10 mt-6">
                <div className="text-[10px] font-bold uppercase tracking-widest text-brand-gold mb-1">Available 24/7</div>
                <div className="text-xs text-white/80">Corporate Transport Support</div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-white/30 uppercase tracking-widest font-bold">
            © {new Date().getFullYear()} Katerere Logistics. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-xs text-white/30 font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-brand-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>

  );
}
