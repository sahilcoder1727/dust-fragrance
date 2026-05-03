import { motion, AnimatePresence } from 'motion/react';
import { useAudioStore } from '../store/audioStore';
import { Volume2 } from 'lucide-react';

export default function EnterExperience() {
  const { isStarted, start } = useAudioStore();

  return (
    <AnimatePresence>
      {!isStarted && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[10000] bg-charcoal flex items-center justify-center overflow-hidden"
        >
          {/* Background Cinematic blur */}
          <div className="absolute inset-0 opacity-30">
            <img 
              src="https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&q=80&w=1920" 
              className="w-full h-full object-cover grayscale"
              alt="Horse background"
            />
          </div>

          <div className="relative z-10 text-center px-6 flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.5 }}
              className="mb-12"
            >
              <h2 className="text-gold text-sm uppercase tracking-[0.6em] mb-4 font-bold">The Royal Legacy</h2>
              <h1 className="text-5xl md:text-7xl font-display text-white mb-2">DUST FRAGRANCE</h1>
              <div className="h-px w-24 bg-gold mx-auto mt-4" />
            </motion.div>

            <motion.button
              onClick={start}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group flex flex-col items-center gap-6"
            >
              <div className="w-20 h-20 rounded-full border border-gold/30 flex items-center justify-center relative group-hover:border-gold transition-colors duration-500">
                <div className="absolute inset-0 rounded-full bg-gold/5 animate-ping" />
                <Volume2 className="text-gold group-hover:scale-110 transition-transform" size={32} />
              </div>
              <span className="text-gold/60 text-xs uppercase tracking-[0.4em] font-bold group-hover:text-gold transition-colors">
                Enter Experience
              </span>
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
