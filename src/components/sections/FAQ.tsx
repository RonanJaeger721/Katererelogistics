import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: "What does Katerere Logistics do?",
    a: "We are a professional freight and transport company specializing in the movement of bulk goods, commercial cargo, and business distribution across Zimbabwe."
  },
  {
    q: "Do you transport freight across Zimbabwe?",
    a: "Yes, we cover all provinces and major towns in Zimbabwe, including Harare, Bulawayo, Mutare, Gweru, Masvingo, and border regions."
  },
  {
    q: "How do I request a quote?",
    a: "You can use the form on this website, send us a WhatsApp message at 077 859 3033, or call our Msasa office directly for immediate transport coordination."
  },
  {
    q: "What information do I need to provide?",
    a: "We generally need to know the pickup and delivery locations, type of goods, estimated weight/load size, and your preferred transport date."
  },
  {
    q: "Do you handle business deliveries?",
    a: "Absolutely. We specialize in B2B logistics, supporting retail shops, wholesalers, construction firms, and agricultural producers with consistent transport support."
  },
  {
    q: "Where are you located?",
    a: "Our head office and operations yard are located at 101 Westpark, Zimphos, Msasa, Harare, Zimbabwe."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white corporate-grid">
      <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="text-brand-gold font-bold uppercase tracking-widest text-[10px] mb-4">LOGISTICS KNOWLEDGE BASE</div>
          <h2 className="text-4xl md:text-5xl font-display font-semibold text-brand-black mb-4 tracking-tight">
            Frequently Asked <span className="text-brand-gold">Questions</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl shadow-sm overflow-hidden border border-slate-200"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
              >
                <span className="font-bold text-brand-black text-sm">{faq.q}</span>
                {openIndex === index ? (
                  <Minus className="w-5 h-5 text-brand-gold" />
                ) : (
                  <Plus className="w-5 h-5 text-brand-black/20" />
                )}
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-8 pb-8 text-brand-grey text-sm leading-relaxed border-t border-slate-50 pt-6">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
