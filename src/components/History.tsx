import { motion } from 'motion/react';

export default function History() {
  return (
    <section className="py-32 relative min-h-[80vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-[-1]">
        <div className="absolute inset-0 bg-charcoal/80" />
        <img 
          src="/horses.jpg"
          alt="Ancient Marwari Stallion"
          className="w-full h-full object-cover grayscale opacity-40"
        />
      </div>

      <div className="container mx-auto px-6">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="space-y-4">
              <span className="text-gold uppercase tracking-[0.4em] text-xs font-bold">The Bloodline</span>
              <h2 className="text-4xl md:text-7xl font-display text-white leading-tight">Heritage of Kings</h2>
            </div>
            
            <div className="space-y-8 text-bone/80 font-serif text-lg md:text-xl leading-relaxed italic">
              <p>
                Legend says the Marwari horse was born from celestial winds. For centuries, these mounts were the pride of the Rajput warriors. Their loyalty was absolute—they were known to carry their masters out of battle even while mortally wounded, navigating by instinct through the blinding desert dust.
              </p>
              <p>
                Their most striking feature—inward-curved ears that touch like a crescent moon—is a hallmark of their purity. At Dust Fragrance, we document the resurgence of this rare breed, ensuring that the neigh of the Marwari continues to echo through the corridors of time.
              </p>
            </div>
            
            <div className="grid grid-cols-3 gap-8 md:gap-16 pt-12 border-t border-gold/20">
              <div className="text-center md:text-left">
                <div className="text-gold text-2xl md:text-4xl font-display">12th C.</div>
                <div className="text-[10px] uppercase tracking-widest text-bone/40 font-bold mt-2">Origins</div>
              </div>
              <div className="text-center md:text-left">
                <div className="text-gold text-2xl md:text-4xl font-display">90°</div>
                <div className="text-[10px] uppercase tracking-widest text-bone/40 font-bold mt-2">Ear Curve</div>
              </div>
              <div className="text-center md:text-left">
                <div className="text-gold text-2xl md:text-4xl font-display">Loyal</div>
                <div className="text-[10px] uppercase tracking-widest text-bone/40 font-bold mt-2">Temperament</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
