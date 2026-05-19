import { motion } from 'motion/react';
import { Phone, Mail, MapPin, MessageSquare, Facebook, Twitter, Instagram, Linkedin, Shield } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="h-[2px] w-12 bg-brand-gold"></div>
              <span className="text-brand-gold font-bold uppercase tracking-widest text-xs">CONNECT WITH US</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-semibold text-brand-black mb-8 leading-tight">
              Ready to Move Your <span className="text-brand-gold">Freight?</span>
            </h2>
            <p className="text-brand-grey text-lg mb-12 max-w-xl">
              Partner with Katerere Logistics for reliable transport across Zimbabwe. Our team is ready to provide you with a tailored logistics solution.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="bg-brand-light p-4 rounded-xl">
                  <Phone className="w-6 h-6 text-brand-gold" />
                </div>
                <div>
                  <h4 className="text-brand-grey font-bold uppercase text-[10px] tracking-widest mb-1">Direct Enquiries</h4>
                  <p className="text-xl font-bold text-brand-black">077 859 3033</p>
                  <p className="text-brand-grey text-sm">Call/WhatsApp for immediate response</p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="bg-brand-light p-4 rounded-xl">
                  <MapPin className="w-6 h-6 text-brand-gold" />
                </div>
                <div>
                  <h4 className="text-brand-grey font-bold uppercase text-[10px] tracking-widest mb-1">Corporate Headquarters</h4>
                  <p className="text-xl font-bold text-brand-black">101 Westpark, Zimphos, Msasa</p>
                  <p className="text-brand-grey text-sm">Harare, Zimbabwe</p>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                  <a key={i} href="#" className="w-12 h-12 rounded-lg bg-brand-light flex items-center justify-center text-brand-black hover:bg-brand-black hover:text-white transition-all border border-slate-100">
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="bg-brand-light p-1 rounded-2xl overflow-hidden shadow-inner border border-slate-200 aspect-square lg:aspect-auto h-full min-h-[450px]">
              {/* Map Illustration */}
              <div className="w-full h-full bg-slate-100 corporate-grid relative flex items-center justify-center">
                <div className="flex flex-col items-center">
                  <div className="relative mb-6">
                    <div className="relative z-10 w-16 h-16 bg-brand-black rounded-2xl flex items-center justify-center shadow-2xl border border-brand-gold/20">
                      <Shield className="w-8 h-8 text-brand-gold" />
                    </div>
                  </div>
                  <div className="text-center group">
                    <h3 className="text-xl font-bold text-brand-black mb-1">Katerere Logistics</h3>
                    <p className="text-brand-grey text-xs uppercase tracking-widest font-semibold mb-6">Msasa, Harare</p>
                    
                    <a 
                      href="https://wa.me/263778593033"
                      className="flex items-center justify-center gap-3 bg-brand-black text-white px-8 py-4 rounded-xl font-bold uppercase text-xs tracking-widest shadow-xl hover:bg-brand-gold hover:text-brand-black transition-all"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Live WhatsApp Support
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
