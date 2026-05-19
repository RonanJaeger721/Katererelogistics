import { motion } from 'motion/react';
import { ShieldCheck, Truck, Clock, Users, PackageCheck, MessageCircle } from 'lucide-react';

const reasons = [
  {
    title: "Reliable Freight Movement",
    text: "Consistent delivery schedules you can depend on for your business operations.",
    icon: ShieldCheck
  },
  {
    title: "Zimbabwe-Wide Support",
    text: "Deep knowledge of national routes and local transport regulations.",
    icon: Truck
  },
  {
    title: "Professional Service",
    text: "Trained logistics personnel committed to high-quality freight handling.",
    icon: Users
  },
  {
    title: "Business-Friendly",
    text: "Tailored transport solutions designed to support business growth and distribution.",
    icon: Clock
  },
  {
    title: "Safe Cargo Handling",
    text: "Multiple safety protocols to ensure cargo reaches its destination in perfect condition.",
    icon: PackageCheck
  },
  {
    title: "Quick WhatsApp Enquiries",
    text: "Instant communication with our team for transport status and new booking requests.",
    icon: MessageCircle
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-brand-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-gold/5 skew-x-12 transform origin-top translate-x-20"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-brand-gold font-black uppercase tracking-widest text-[10px] block mb-4"
            >
              OUR PROMISE
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-display font-semibold text-white mb-8 tracking-tight"
            >
              Why Businesses Trust <br/>
              <span className="text-brand-gold">Katerere Logistics</span>
            </motion.h2>
            <p className="text-white/50 text-lg leading-relaxed mb-10 max-w-xl">
              We understand that your freight is the lifeblood of your business. That's why we focus on total reliability, safety, and clear communication across every kilometer.
            </p>
            
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-sm">
              <div className="flex items-center gap-6">
                <div className="text-5xl font-bold text-brand-gold">100%</div>
                <div className="text-white text-[10px] font-bold uppercase tracking-widest opacity-60">Commitment to <br/>Safety & Reliability</div>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {reasons.map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-brand-charcoal p-8 rounded-2xl border border-white/5 shadow-2xl group hover:border-brand-gold/50 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-6 group-hover:bg-brand-gold transition-colors">
                  <reason.icon className="w-6 h-6 text-brand-gold group-hover:text-brand-black transition-colors" />
                </div>
                <h3 className="text-white font-bold text-sm mb-3">{reason.title}</h3>
                <p className="text-white/40 text-xs leading-relaxed">{reason.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
