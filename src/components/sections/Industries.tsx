import { motion } from 'motion/react';
import { ShoppingBag, Hammer, Wheat, Factory, Warehouse, Building2, Box } from 'lucide-react';

const industries = [
  { name: "Retail Businesses", icon: ShoppingBag },
  { name: "Construction Suppliers", icon: Hammer },
  { name: "Agriculture", icon: Wheat },
  { name: "Manufacturing", icon: Factory },
  { name: "Warehousing", icon: Warehouse },
  { name: "Wholesale & Distribution", icon: Building2 },
  { name: "General Cargo Clients", icon: Box }
];

export default function Industries() {
  return (
    <section className="py-24 bg-brand-light corporate-grid">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-brand-gold font-bold uppercase tracking-widest text-[10px] mb-4"
        >
          VERSATILE SHIPPING
        </motion.div>
        <h2 className="text-4xl md:text-5xl font-display font-semibold text-brand-black mb-16 tracking-tight">
          Industries We <span className="text-brand-gold">Serve</span>
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
          {industries.map((industry, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center gap-4 group hover:border-brand-gold/30 transition-all"
            >
              <div className="w-12 h-12 rounded-lg bg-brand-light flex items-center justify-center group-hover:bg-brand-black transition-colors">
                <industry.icon className="w-5 h-5 text-brand-gold" />
              </div>
              <span className="font-bold text-brand-black text-[10px] uppercase tracking-widest text-center leading-tight">
                {industry.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
