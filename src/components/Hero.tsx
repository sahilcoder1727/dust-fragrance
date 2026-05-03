import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { useAudioStore } from '../store/audioStore';

export default function Hero() {
  const { scrollY } = useScroll();
  const { isStarted } = useAudioStore();
  
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 1.05]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <motion.div 
        style={{ y, scale }}
        className="absolute inset-0 z-[-1]"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal/40" />
        <img 
          src="/horse.jpg"
          alt="Royal Marwari Horse"
          className="w-full h-full object-cover object-[50%_center] md:object-[70%_center]"
        />
      </motion.div>

      <div className="container mx-auto px-6 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isStarted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
          style={{ opacity }}
        >
          <motion.div 
            className="flex flex-col items-center mb-8"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <div className="h-px w-12 bg-gold/50 mb-4" />
            <span className="text-gold text-xs md:text-sm uppercase tracking-[0.6em] font-bold">
              Heritage of the desert
            </span>
          </motion.div>

          <h1 className="text-5xl md:text-9xl font-display mb-6 tracking-tight leading-tight">
            <span className="block text-white">DUST</span>
            <span className="block text-gold text-shadow-gold">FRAGRANCE</span>
          </h1>
          
          <p className="text-bone/80 text-lg md:text-2xl max-w-2xl mx-auto font-serif italic mt-8">
            Experience the royal spirit of Rajasthan's legendary Marwari Stallions.
          </p>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gold/40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <ChevronDown size={24} className="animate-bounce" />
      </motion.div>
    </section>
  );
}
