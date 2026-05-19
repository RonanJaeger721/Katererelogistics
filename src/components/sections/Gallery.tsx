import { motion } from 'motion/react';

const images = [
  { url: "/src/assets/images/hero_freight_truck_1779198353743.png", title: "Heavy Transport" },
  { url: "/src/assets/images/warehouse_loading_1779198369560.png", title: "Loading Dock" },
  { url: "/src/assets/images/logistics_fleet_1779198385665.png", title: "Fleet Management" },
  { url: "/src/assets/images/cargo_handling_1779198403976.png", title: "Secure Cargo" },
  { url: "https://picsum.photos/seed/freight1/800/600", title: "Highway Routes" },
  { url: "https://picsum.photos/seed/logistics2/800/600", title: "Business Support" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="text-brand-gold font-bold uppercase tracking-widest text-[10px] mb-4">OPERATIONAL VISUALS</div>
          <h2 className="text-4xl md:text-5xl font-display font-semibold text-brand-black tracking-tight">
            Logistics <span className="text-brand-gold">Operations</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative h-80 overflow-hidden rounded-2xl shadow-sm border border-slate-200"
            >
              <img 
                src={img.url} 
                alt={img.title}
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                <span className="text-white font-bold text-sm uppercase tracking-widest">{img.title}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
