import { motion } from 'motion/react';
import { ClipboardList, MapPinned, Receipt, CheckCircle2 } from 'lucide-react';

const steps = [
  {
    title: "Request Message",
    desc: "Send your transport request via our form or WhatsApp.",
    icon: ClipboardList
  },
  {
    title: "Details Sharing",
    desc: "Share pickup & delivery locations and cargo details.",
    icon: MapPinned
  },
  {
    title: "Receive Quote",
    desc: "We provide a competitive quote within minutes.",
    icon: Receipt
  },
  {
    title: "Freight Moved",
    desc: "Your cargo is handled and delivered safely.",
    icon: CheckCircle2
  }
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-brand-gold font-bold uppercase tracking-widest text-[10px] mb-4"
          >
            OUR PROCESS
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-display font-semibold text-brand-black mb-4 tracking-tight">
            Streamlined <span className="text-brand-gold">Operations</span>
          </h2>
          <p className="text-brand-grey text-sm">How we handle your logistics from enquiry to delivery</p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden lg:block absolute top-[40px] left-0 right-0 h-[1px] bg-slate-200"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="bg-white border border-slate-200 w-20 h-20 rounded-2xl mx-auto flex items-center justify-center mb-8 shadow-sm relative transition-all group-hover:border-brand-gold group-hover:shadow-lg">
                  <span className="absolute -top-3 -left-3 bg-brand-gold text-brand-black w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs shadow-lg">
                    {index + 1}
                  </span>
                  <step.icon className="w-7 h-7 text-brand-gold" />
                </div>
                <h3 className="text-lg font-bold text-brand-black mb-3">{step.title}</h3>
                <p className="text-brand-grey text-sm leading-relaxed max-w-[200px] mx-auto">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
