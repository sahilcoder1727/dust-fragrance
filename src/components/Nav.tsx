import { motion } from 'motion/react';
import { Menu, Youtube } from 'lucide-react';

export default function Nav() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 1, delay: 1 }}
      className="fixed top-0 left-0 right-0 z-[50] p-6 flex justify-between items-center mix-blend-difference"
    >
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 border border-gold rounded-full flex items-center justify-center">
          <span className="text-gold font-display text-xl">D</span>
        </div>
        <span className="font-display tracking-[0.2em] text-xs hidden md:block">Dust Fragrance</span>
      </div>

      <div className="flex items-center gap-8">
        <div className="hidden md:flex gap-8 text-[10px] uppercase tracking-widest font-bold text-bone/60">
          <a href="#about" className="hover:text-gold transition-colors">Legacy</a>
          <a href="#videos" className="hover:text-gold transition-colors">Vlogs</a>
          <a href="#events" className="hover:text-gold transition-colors">Fairs</a>
        </div>
        
        <a 
          href="https://www.youtube.com/@SugandhMaatiRi" 
          target="_blank" 
          rel="noreferrer"
          className="bg-gold/10 border border-gold/20 px-4 py-2 rounded-full flex items-center gap-2 group hover:bg-gold hover:text-charcoal transition-all"
        >
          <Youtube size={14} />
          <span className="text-[10px] font-bold uppercase tracking-widest group-hover:block">Subscribe</span>
        </a>

        <button className="text-gold">
          <Menu size={24} />
        </button>
      </div>
    </motion.nav>
  );
}
