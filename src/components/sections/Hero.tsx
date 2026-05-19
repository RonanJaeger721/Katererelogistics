import { motion } from 'motion/react';
import { ArrowRight, MessageSquare, ShieldCheck, MapPin, Clock, Briefcase } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[800px] flex items-center overflow-hidden bg-brand-black">
      {/* Background with Professional Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/src/assets/images/hero_freight_truck_1779198353743.png" 
          alt="Katerere Logistics Freight"
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 w-full pt-40 pb-24">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="flex items-center gap-4 mb-12">
              <div className="h-[2px] w-12 bg-brand-gold"></div>
              <span className="text-brand-gold font-bold uppercase tracking-[0.3em] text-[10px] md:text-xs">
                Katerere Logistics
              </span>
            </div>

            <h1 className="text-5xl md:text-8xl font-display font-semibold text-white leading-[1.15] mb-16 tracking-tight">
              Reliable Freight. <br/>
              <span className="text-brand-gold">Exceptional Service.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-white/70 mb-20 leading-relaxed max-w-2xl">
              Delivering professional transport and supply chain solutions across Zimbabwe. We combine industrial strength with corporate precision to move your business forward.
            </p>

            <div className="flex flex-col sm:flex-row gap-5">
              <a 
                href="#quote"
                className="flex items-center justify-center gap-3 bg-brand-gold hover:bg-brand-gold-light text-brand-black px-12 py-5 rounded-xl text-sm font-bold uppercase transition-all shadow-xl hover:-translate-y-1 group"
              >
                Request a Proposal
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="https://wa.me/263778593033"
                className="flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 text-white border border-white/10 backdrop-blur-md px-12 py-5 rounded-xl text-sm font-bold uppercase transition-all"
              >
                <MessageSquare className="w-4 h-4 text-brand-gold" />
                Contact Office
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="mt-24 grid grid-cols-2 lg:grid-cols-4 gap-8 border-t border-white/10 pt-12"
          >
            {[
              { icon: Briefcase, text: "Bulk Freight" },
              { icon: MapPin, text: "National Grid" },
              { icon: ShieldCheck, text: "Cargo Security" },
              { icon: Clock, text: "On-Time Delivery" }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <item.icon className="w-5 h-5 text-brand-gold/80" />
                <span className="text-white/60 text-[10px] font-bold uppercase tracking-wider">{item.text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
      >
        <div className="w-5 h-9 border-2 border-white rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-brand-gold rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
}
