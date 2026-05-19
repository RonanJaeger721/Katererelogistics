import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle, Loader2 } from 'lucide-react';
import { submitQuote } from '../../services/api';

export default function QuoteForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    pickup: '',
    delivery: '',
    goodsType: '',
    loadSize: '',
    date: '',
    instructions: ''
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      await submitQuote(formData);
      setStatus('success');
      setFormData({
        name: '', phone: '', email: '', pickup: '', 
        delivery: '', goodsType: '', loadSize: '', 
        date: '', instructions: ''
      });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      console.error(error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <section id="quote" className="py-24 bg-brand-light relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="bg-brand-black p-8 md:p-12 rounded-3xl shadow-2xl relative overflow-hidden">
          {/* Subtle pattern background */}
          <div className="absolute inset-0 opacity-5 pointer-events-none corporate-grid"></div>

          <div className="relative z-10">
            <div className="text-center mb-12">
              <div className="text-brand-gold font-bold uppercase tracking-widest text-[10px] mb-4">DIRECT ENQUIRY FORM</div>
              <h2 className="text-3xl md:text-5xl font-display font-semibold text-white mb-4 tracking-tight">Request a <span className="text-brand-gold">Transport Proposal</span></h2>
              <p className="text-white/50 text-sm">Provide your freight details and our team will coordinate a formal quote.</p>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-white/40 text-[10px] font-bold uppercase tracking-widest ml-2">Contact Name</label>
                <input 
                  required
                  type="text" 
                  placeholder="Your Name"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder-white/20 focus:border-brand-gold/50 transition-all outline-none"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-white/40 text-[10px] font-bold uppercase tracking-widest ml-2">Phone / WhatsApp</label>
                <input 
                  required
                  type="tel" 
                  placeholder="077 859 3033"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder-white/20 focus:border-brand-gold/50 transition-all outline-none"
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-white/40 text-[10px] font-bold uppercase tracking-widest ml-2">Collection Point</label>
                <input 
                  required
                  type="text" 
                  placeholder="Harare / Msasa / Bulawayo"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder-white/20 focus:border-brand-gold/50 transition-all outline-none"
                  value={formData.pickup}
                  onChange={e => setFormData({...formData, pickup: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-white/40 text-[10px] font-bold uppercase tracking-widest ml-2">Delivery Destination</label>
                <input 
                  required
                  type="text" 
                  placeholder="Enter Destination"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder-white/20 focus:border-brand-gold/50 transition-all outline-none"
                  value={formData.delivery}
                  onChange={e => setFormData({...formData, delivery: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-white/40 text-[10px] font-bold uppercase tracking-widest ml-2">Goods Category</label>
                <input 
                  required
                  type="text" 
                  placeholder="Bulk / Retail / Industrial"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder-white/20 focus:border-brand-gold/50 transition-all outline-none"
                  value={formData.goodsType}
                  onChange={e => setFormData({...formData, goodsType: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-white/40 text-[10px] font-bold uppercase tracking-widest ml-2">Estimated Tonnage</label>
                <input 
                  required
                  type="text" 
                  placeholder="Load size (e.g. 10 Tons)"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder-white/20 focus:border-brand-gold/50 transition-all outline-none"
                  value={formData.loadSize}
                  onChange={e => setFormData({...formData, loadSize: e.target.value})}
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <label className="text-white/40 text-[10px] font-bold uppercase tracking-widest ml-2">Additional Specifications</label>
                <textarea 
                  rows={3}
                  placeholder="Special handling instructions or cargo details..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder-white/20 focus:border-brand-gold/50 transition-all outline-none shadow-inner"
                  value={formData.instructions}
                  onChange={e => setFormData({...formData, instructions: e.target.value})}
                ></textarea>
              </div>

              <div className="md:col-span-2 pt-6">
                <button 
                  disabled={status === 'loading'}
                  className="w-full bg-brand-gold hover:bg-brand-gold-light disabled:bg-slate-700 text-brand-black py-5 rounded-2xl font-bold uppercase tracking-widest text-sm shadow-xl shadow-brand-gold/10 transition-all flex items-center justify-center gap-3 overflow-hidden group"
                >
                  {status === 'loading' ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : status === 'success' ? (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      Enquiry Submitted Successfully
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      Send Logistics Enquiry
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
