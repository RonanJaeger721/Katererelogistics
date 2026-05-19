import { motion } from 'motion/react';
import { Star, User } from 'lucide-react';

const testimonials = [
  {
    name: "Tinashe Moyo",
    role: "Proprietor, Moyo Wholesale",
    text: "Katerere Logistics has been our primary transport partner for over a year. Their reliability in moving bulk stock from Harare to Gweru is unmatched. Highly professional team.",
    rating: 5
  },
  {
    name: "Sekai Chanakira",
    role: "Operations Manager",
    text: "Moving agricultural inputs can be tricky, but Katerere made it look easy. Safe handling and clear communication until the freight reached the farm.",
    rating: 5
  },
  {
    name: "Lovemore Dube",
    role: "Construction Contractor",
    text: "The best part about them is the quick response on WhatsApp. When we need a truck for a last-minute materials delivery, they always coordinate fast.",
    rating: 5
  },
  {
    name: "Rumbidzai Gomo",
    role: "Retail Chain Owner",
    text: "Professional, punctual, and transparent pricing. Katerere Logistics understands business requirements better than most in Zimbabwe.",
    rating: 4
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-brand-light relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-brand-gold font-bold uppercase tracking-widest text-[10px] mb-4"
          >
            PARTNER TESTIMONIALS
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-display font-semibold text-brand-black tracking-tight">
            Trusted by <span className="text-brand-gold">Industry Professionals</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-10 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between group hover:border-brand-gold/20 transition-all"
            >
              <div>
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < t.rating ? 'text-brand-gold fill-brand-gold' : 'text-slate-200'}`} />
                  ))}
                </div>
                <p className="text-brand-black/80 text-lg leading-relaxed mb-8">"{t.text}"</p>
              </div>
              <div className="flex items-center gap-4 border-t border-slate-100 pt-6">
                <div className="bg-brand-light p-3 rounded-lg">
                  <User className="w-5 h-5 text-brand-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-black text-sm">{t.name}</h4>
                  <p className="text-brand-grey text-[10px] font-bold uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
