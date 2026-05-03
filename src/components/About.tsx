import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-48 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          <motion.div 
            className="w-full lg:flex-1"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <div className="relative">
              <div className="absolute -top-10 -left-10 text-gold/10 text-9xl font-display select-none">
                MARWAR
              </div>
              <img 
                src="https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&q=80&w=1200"
                alt="Marwari Horse"
                className="rounded-lg shadow-2xl relative z-10 border border-white/5 w-full aspect-[4/5] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 border-r border-b border-gold/30" />
            </div>
          </motion.div>

          <motion.div 
            className="w-full lg:flex-1 space-y-6 md:space-y-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="space-y-4">
              <h2 className="text-3xl md:text-6xl font-display text-white">The <span className="text-gold">Scent</span> of the Sands</h2>
              <div className="h-1 w-16 bg-gold" />
            </div>
            
            <p className="text-bone/70 text-base md:text-xl leading-relaxed font-serif">
              Dust Fragrance captures the raw, unfiltered beauty of Rajasthan's horse culture. It's the sound of galloping hooves against the dunes, the glint of royal silver on a stallion's bridle, and the deep bond between a horse and its homeland.
            </p>
            
            <p className="text-bone/60 text-sm md:text-lg leading-relaxed font-serif italic">
              "We don't just film horses; we document a living legend that has shaped the history of empires."
            </p>
            
            <div className="pt-4">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto px-10 py-5 bg-gold text-charcoal font-bold uppercase tracking-[0.2em] text-xs shadow-[0_10px_30px_rgba(201,160,80,0.2)]"
              >
                Join the Journey
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
