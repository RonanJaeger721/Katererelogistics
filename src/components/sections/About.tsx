import { motion } from 'motion/react';
import { Info, MapPin, Truck, ShieldCheck, Mail, Phone, MessageSquare } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="/src/assets/images/warehouse_loading_1779198369560.png" 
                alt="Logistics Operations in Msasa" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="absolute -bottom-8 -right-8 z-20 bg-brand-black text-white p-8 rounded-2xl shadow-2xl hidden md:block border-b-4 border-brand-gold">
              <div className="text-3xl font-display font-bold mb-1">MSASA</div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">Harare Head Office</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="h-[2px] w-12 bg-brand-gold"></div>
              <span className="text-brand-gold font-bold uppercase tracking-widest text-xs">WHO WE ARE</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-semibold text-brand-black mb-8 leading-tight">
              Moving Zimbabwe’s Business <span className="text-brand-gold">Forward</span>
            </h2>
            <div className="space-y-6 text-brand-grey text-lg leading-relaxed">
              <p>
                Katerere Logistics is a premier freight and logistics provider dedicated to safe, efficient, and reliable cargo movement across Zimbabwe. 
              </p>
              <p>
                Headquartered in <strong className="text-brand-black">Msasa, Harare</strong>, we operate at the heart of the national transport corridor, enabling seamless coordination and rapid mobilization for our clients.
              </p>
              <p>
                Our commitment to excellence is built on three pillars: <span className="text-brand-black font-semibold">Reliability, Professionalism, and Safety.</span> We treat every consignment with the highest level of care.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-8 border-t border-slate-100 pt-10">
              <div className="flex gap-4">
                <div className="bg-brand-light p-3 rounded-lg">
                  <MapPin className="w-5 h-5 text-brand-gold shrink-0" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-black text-sm">Location</h4>
                  <p className="text-brand-grey text-xs">101 Westpark, Zimphos, Msasa</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-brand-light p-3 rounded-lg">
                  <Truck className="w-5 h-5 text-brand-gold shrink-0" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-black text-sm">Specialization</h4>
                  <p className="text-brand-grey text-xs">Commercial Freight & Bulk Cargo</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap gap-4">
              <a href="#quote" className="bg-brand-black text-white px-8 py-3 rounded-lg font-bold uppercase text-xs tracking-widest hover:bg-brand-gold hover:text-brand-black transition-all shadow-lg shadow-brand-black/10">
                Partner With Us
              </a>
              <a href="tel:0778593033" className="border-2 border-brand-black text-brand-black px-8 py-3 rounded-lg font-bold uppercase text-xs tracking-widest hover:bg-brand-black hover:text-white transition-all">
                Contact Office
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
