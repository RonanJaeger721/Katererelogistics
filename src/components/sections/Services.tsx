import { motion } from 'motion/react';
import { ArrowRight, Package, Truck, Boxes, Map, Building2, Globe, Calendar, Briefcase } from 'lucide-react';

const services = [
  {
    title: "Freight Transport",
    description: "Reliable long-haul freight movement for bulk goods across all Zimbabwean provinces.",
    icon: Truck
  },
  {
    title: "Cargo Movement",
    description: "Safe and secure handling of sensitive cargo with professional loading and offloading.",
    icon: Boxes
  },
  {
    title: "Business Deliveries",
    description: "Dedicated transport support for retail and wholesale business distribution networks.",
    icon: Building2
  },
  {
    title: "Logistics Coordination",
    description: "Expert planning and route optimization to ensure your freight moves efficiently.",
    icon: Map
  },
  {
    title: "Commercial Transport",
    description: "Heavy-duty truck solutions for industrial and commercial manufacturing sectors.",
    icon: Package
  },
  {
    title: "Zimbabwe-Wide Freight",
    description: "Extensive network covering Harare, Bulawayo, Mutare, Gweru and beyond.",
    icon: Globe
  },
  {
    title: "Scheduled Transport",
    description: "Regularly scheduled routes for consistent supply chain requirements.",
    icon: Calendar
  },
  {
    title: "Project-Based Transport",
    description: "Custom logistics solutions for large-scale construction or agricultural projects.",
    icon: Briefcase
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-brand-light relative corporate-grid">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-brand-gold font-bold uppercase tracking-widest text-[10px] mb-4 flex items-center justify-center gap-4"
          >
            <div className="h-[1px] w-8 bg-brand-gold/30"></div>
            Core Expertise
            <div className="h-[1px] w-8 bg-brand-gold/30"></div>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display font-semibold text-brand-black mb-6"
          >
            Professional Logistics <span className="text-brand-gold">Solutions</span>
          </motion.h2>
          <p className="text-brand-grey max-w-2xl mx-auto text-lg">
            High-performance transport services designed to optimize your supply chain and ensure reliable cargo delivery throughout Zimbabwe.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-brand-gold/20 transition-all group"
            >
              <div className="w-14 h-14 rounded-lg bg-brand-light flex items-center justify-center mb-10 group-hover:bg-brand-black transition-all">
                <service.icon className="w-6 h-6 text-brand-gold" />
              </div>
              <h3 className="text-lg font-bold text-brand-black mb-4">
                {service.title}
              </h3>
              <p className="text-brand-grey text-[13px] leading-relaxed mb-8">
                {service.description}
              </p>
              <a 
                href="#quote" 
                className="text-[10px] font-bold uppercase tracking-widest text-brand-black flex items-center gap-2 hover:text-brand-gold transition-colors"
              >
                Inquire Service
                <ArrowRight className="w-3 h-3" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
