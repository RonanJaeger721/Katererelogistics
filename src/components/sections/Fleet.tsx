import { motion } from 'motion/react';
import { Truck, Navigation, Settings, LayoutGrid, PackageCheck, Headphones } from 'lucide-react';

const capabilities = [
  { title: "Freight Vehicles", icon: Truck },
  { title: "Cargo Movement", icon: PackageCheck },
  { title: "Business Deliveries", icon: LayoutGrid },
  { title: "Route Planning", icon: Navigation },
  { title: "Load Coordination", icon: Settings },
  { title: "Transport Support", icon: Headphones },
];

export default function Fleet() {
  return (
    <section id="fleet" className="py-24 bg-brand-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-brand-gold font-bold uppercase tracking-widest text-[10px] mb-4"
            >
              OUR OPERATIONAL CAPABILITY
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-display font-semibold mb-8 tracking-tight">
              A Strategic Range of <br/>
              <span className="text-brand-gold">Transport Assets</span>
            </h2>
            <p className="text-white/50 text-lg mb-12 max-w-md">
              Our diverse fleet is maintained to global standards, ready to handle specialized requirements from palletized retailers to heavy industrial freight.
            </p>

            <div className="grid grid-cols-2 gap-8">
              {capabilities.map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="bg-white/5 p-3 rounded-lg border border-white/10 group-hover:bg-brand-gold transition-colors">
                    <item.icon className="w-5 h-5 text-brand-gold" />
                  </div>
                  <span className="font-bold text-white/80 text-[11px] uppercase tracking-wider">{item.title}</span>
                </motion.div>
              ))}
            </div>

            <p className="mt-12 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] border-l-2 border-brand-gold pl-4">
              Enquire for specific tonnage and fleet availability.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="/src/assets/images/logistics_fleet_1779198385665.png" 
                alt="Katerere Logistics Fleet"
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -inset-4 border border-brand-gold/20 rounded-2xl -z-0"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
